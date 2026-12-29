import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_POSTS,
  INSTAGRAM_PROFILE_URL,
} from "@/data/instagram";
import type { InstagramPost } from "@/types";

export const INSTAGRAM_GRAPH_API_VERSION = "v22.0";
export const INSTAGRAM_CACHE_TTL_MS = 15 * 60 * 1000;
export const INSTAGRAM_FAILURE_BACKOFF_MS = 60 * 1000;
export const INSTAGRAM_FETCH_TIMEOUT_MS = 10_000;

export type InstagramFeedSource = "live" | "fallback";

export interface EnrichedInstagramPost extends InstagramPost {
  profileUrl: string;
  handle: string;
}

export interface InstagramFeedResponse {
  success: true;
  source: InstagramFeedSource;
  handle: string;
  profileUrl: string;
  lastUpdated: string;
  posts: EnrichedInstagramPost[];
}

export type InstagramFetcher = (
  input: string,
  init?: RequestInit
) => Promise<Pick<Response, "ok" | "status" | "json">>;

export interface InstagramFeedOptions {
  env?: NodeJS.ProcessEnv;
  fetcher?: InstagramFetcher;
  now?: number;
}

interface RawGraphMediaItem {
  id?: unknown;
  caption?: unknown;
  media_type?: unknown;
  media_url?: unknown;
  thumbnail_url?: unknown;
  permalink?: unknown;
  timestamp?: unknown;
  like_count?: unknown;
  comments_count?: unknown;
}

interface RawPageAccountItem {
  instagram_business_account?: {
    id?: unknown;
    username?: unknown;
  } | null;
}

interface RawAssignedAccountItem {
  id?: unknown;
  username?: unknown;
}

interface CachedFeedEntry {
  response: InstagramFeedResponse;
  fetchedAt: number;
}

const PLACEHOLDER_TOKENS = [
  "your_instagram_graph_access_token_here",
  "BURAYA_TOKEN_YAZINIZ",
  "replace_with_instagram_token",
];

const MEDIA_FIELDS = [
  "id",
  "caption",
  "media_type",
  "media_url",
  "thumbnail_url",
  "permalink",
  "timestamp",
  "like_count",
  "comments_count",
].join(",");

const DEFAULT_CAPTION =
  "Pınarlık Doğal Gıda Ürünleri — Denizli Tavas bahçemizden güncel paylaşım.";

let feedCache: CachedFeedEntry | null = null;
let lastFailureAt: number | null = null;

/** Reset the in-memory Instagram feed cache and failure backoff (useful for clean test isolation). */
export function clearInstagramFeedCache(): void {
  feedCache = null;
  lastFailureAt = null;
}

function readConfiguredToken(env: NodeJS.ProcessEnv): string | null {
  const token = env.INSTAGRAM_ACCESS_TOKEN?.trim();
  if (
    !token ||
    PLACEHOLDER_TOKENS.some((placeholder) => token.includes(placeholder))
  ) {
    return null;
  }
  return token;
}

function resolveProfileIdentity(env: NodeJS.ProcessEnv): {
  handle: string;
  profileUrl: string;
} {
  const handle = env.NEXT_PUBLIC_INSTAGRAM_HANDLE?.trim() || INSTAGRAM_HANDLE;
  return {
    handle,
    profileUrl: `https://www.instagram.com/${handle}/`,
  };
}

function isHttpsUrl(value: unknown): value is string {
  if (typeof value !== "string") return false;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

function isInstagramPermalinkUrl(value: unknown): value is string {
  if (typeof value !== "string") return false;
  try {
    const parsed = new URL(value);
    const host = parsed.hostname.toLowerCase();
    return (
      parsed.protocol === "https:" &&
      (host === "instagram.com" || host.endsWith(".instagram.com"))
    );
  } catch {
    return false;
  }
}

/** Extract up to 6 unique lowercase hashtag tokens from an Instagram caption. */
export function extractHashtags(caption: string): string[] {
  const tags: string[] = [];
  const seen = new Set<string>();
  const pattern = /#([\p{L}\p{N}_]+)/gu;

  let match = pattern.exec(caption);
  while (match !== null && tags.length < 6) {
    const tag = match[1]?.toLowerCase();
    if (tag && !seen.has(tag)) {
      seen.add(tag);
      tags.push(tag);
    }
    match = pattern.exec(caption);
  }

  return tags;
}

/** Format an ISO 8601 timestamp into readable Turkish month/year display. */
export function formatTurkishPostDate(timestamp?: string): string {
  if (!timestamp) return "Güncel";
  const parsed = Date.parse(timestamp);
  if (Number.isNaN(parsed)) return "Güncel";

  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(parsed));
}

/** Map a raw Meta/Instagram Graph API media node into a verified `InstagramPost` entry. */
export function mapGraphMediaToPost(
  item: RawGraphMediaItem,
  fallbackProfileUrl: string = INSTAGRAM_PROFILE_URL
): InstagramPost | null {
  const id = typeof item.id === "string" ? item.id.trim() : "";
  if (!id) return null;

  const mediaType =
    typeof item.media_type === "string" ? item.media_type.toUpperCase() : "";
  const candidateImage =
    mediaType === "VIDEO"
      ? item.thumbnail_url
      : isHttpsUrl(item.media_url)
        ? item.media_url
        : item.thumbnail_url;

  if (!isHttpsUrl(candidateImage)) {
    return null;
  }

  const caption =
    typeof item.caption === "string" && item.caption.trim().length > 0
      ? item.caption.trim()
      : DEFAULT_CAPTION;
  const postUrl = isInstagramPermalinkUrl(item.permalink)
    ? item.permalink
    : fallbackProfileUrl;
  const date = formatTurkishPostDate(
    typeof item.timestamp === "string" ? item.timestamp : undefined
  );
  const likes =
    typeof item.like_count === "number" && Number.isFinite(item.like_count)
      ? item.like_count
      : 0;
  const comments =
    typeof item.comments_count === "number" &&
    Number.isFinite(item.comments_count)
      ? item.comments_count
      : 0;

  return {
    id,
    caption,
    imageUrl: candidateImage,
    postUrl,
    date,
    likes,
    comments,
    tags: extractHashtags(caption),
  };
}

async function fetchMetaJson<T>(
  url: string,
  token: string,
  fetcher: InstagramFetcher
): Promise<T> {
  const response = await fetcher(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
    signal: AbortSignal.timeout(INSTAGRAM_FETCH_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`Meta Graph API responded with HTTP ${response.status}`);
  }

  return (await response.json()) as T;
}

function pickPreferredAccountId(
  candidates: Array<{ id?: unknown; username?: unknown }>,
  targetHandle: string
): string | null {
  const normalizedTarget = targetHandle.toLowerCase();
  const valid = candidates.filter(
    (entry): entry is { id: string; username?: string } =>
      typeof entry.id === "string" && entry.id.trim().length > 0
  );
  if (valid.length === 0) return null;

  const exactMatch = valid.find(
    (entry) =>
      typeof entry.username === "string" &&
      entry.username.toLowerCase() === normalizedTarget
  );
  return (exactMatch ?? valid[0]).id.trim();
}

async function resolveBusinessAccountId(
  token: string,
  handle: string,
  env: NodeJS.ProcessEnv,
  fetcher: InstagramFetcher
): Promise<string> {
  const configuredId = env.INSTAGRAM_ACCOUNT_ID?.trim();
  if (configuredId) {
    return configuredId;
  }

  const pageAccountsUrl =
    `https://graph.facebook.com/${INSTAGRAM_GRAPH_API_VERSION}/me/accounts` +
    "?fields=id,name,instagram_business_account{id,username}";
  try {
    const pagePayload = await fetchMetaJson<{ data?: RawPageAccountItem[] }>(
      pageAccountsUrl,
      token,
      fetcher
    );
    const linked = (pagePayload.data ?? [])
      .map((row) => row.instagram_business_account)
      .filter(
        (acc): acc is NonNullable<RawPageAccountItem["instagram_business_account"]> =>
          Boolean(acc)
      );
    const fromPages = pickPreferredAccountId(linked, handle);
    if (fromPages) return fromPages;
  } catch {
    // Fall through to Unified Login assigned_instagram_accounts lookup.
  }

  const assignedUrl =
    `https://graph.facebook.com/${INSTAGRAM_GRAPH_API_VERSION}/me/assigned_instagram_accounts` +
    "?fields=id,username";
  const assignedPayload = await fetchMetaJson<{
    data?: RawAssignedAccountItem[];
  }>(assignedUrl, token, fetcher);
  const fromAssigned = pickPreferredAccountId(
    assignedPayload.data ?? [],
    handle
  );

  if (!fromAssigned) {
    throw new Error("No linked Instagram Business/Creator account found for token");
  }
  return fromAssigned;
}

/** Fetch live Instagram media posts using `IG...` or `EAA...` Graph API access tokens. */
export async function fetchLiveInstagramPosts(
  token: string,
  env: NodeJS.ProcessEnv = process.env,
  fetcher: InstagramFetcher = fetch
): Promise<InstagramPost[]> {
  const { handle, profileUrl } = resolveProfileIdentity(env);

  let mediaUrl: string;
  if (token.startsWith("IG")) {
    mediaUrl =
      `https://graph.instagram.com/${INSTAGRAM_GRAPH_API_VERSION}/me/media` +
      `?fields=${MEDIA_FIELDS}&limit=9`;
  } else {
    const accountId = await resolveBusinessAccountId(
      token,
      handle,
      env,
      fetcher
    );
    mediaUrl =
      `https://graph.facebook.com/${INSTAGRAM_GRAPH_API_VERSION}/${encodeURIComponent(accountId)}/media` +
      `?fields=${MEDIA_FIELDS}&limit=9`;
  }

  const payload = await fetchMetaJson<{ data?: RawGraphMediaItem[] }>(
    mediaUrl,
    token,
    fetcher
  );
  const posts = (payload.data ?? [])
    .map((item) => mapGraphMediaToPost(item, profileUrl))
    .filter((post): post is InstagramPost => post !== null);

  if (posts.length === 0) {
    throw new Error("Graph API returned zero renderable image posts");
  }

  return posts;
}

function buildFeedResponse(
  source: InstagramFeedSource,
  posts: InstagramPost[],
  env: NodeJS.ProcessEnv,
  now: number
): InstagramFeedResponse {
  const { handle, profileUrl } = resolveProfileIdentity(env);
  return {
    success: true,
    source,
    handle,
    profileUrl,
    lastUpdated: new Date(now).toISOString(),
    posts: posts.map((post) => ({
      ...post,
      profileUrl,
      handle,
    })),
  };
}

/** Return cached live Instagram posts when configured, with automatic fallback to curated farm posts. */
export async function getInstagramFeed(
  options: InstagramFeedOptions = {}
): Promise<InstagramFeedResponse> {
  const env = options.env ?? process.env;
  const fetcher = options.fetcher ?? fetch;
  const now = options.now ?? Date.now();
  const token = readConfiguredToken(env);

  if (!token) {
    return buildFeedResponse("fallback", INSTAGRAM_POSTS, env, now);
  }

  if (
    feedCache &&
    feedCache.response.source === "live" &&
    now - feedCache.fetchedAt < INSTAGRAM_CACHE_TTL_MS
  ) {
    return feedCache.response;
  }

  if (lastFailureAt !== null && now - lastFailureAt < INSTAGRAM_FAILURE_BACKOFF_MS) {
    if (feedCache && feedCache.response.source === "live") {
      return feedCache.response;
    }
    return buildFeedResponse("fallback", INSTAGRAM_POSTS, env, now);
  }

  try {
    const livePosts = await fetchLiveInstagramPosts(token, env, fetcher);
    const liveResponse = buildFeedResponse("live", livePosts, env, now);
    feedCache = { response: liveResponse, fetchedAt: now };
    lastFailureAt = null;
    return liveResponse;
  } catch (error: unknown) {
    lastFailureAt = now;
    console.error(
      "[instagram] Live feed fetch failed:",
      error instanceof Error ? error.message : "Unknown error"
    );
    if (feedCache && feedCache.response.source === "live") {
      return feedCache.response;
    }
    return buildFeedResponse("fallback", INSTAGRAM_POSTS, env, now);
  }
}
