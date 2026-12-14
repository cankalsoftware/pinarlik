import assert from "node:assert/strict";
import test from "node:test";
import { INSTAGRAM_POSTS } from "@/data/instagram";
import {
  clearInstagramFeedCache,
  extractHashtags,
  formatTurkishPostDate,
  getInstagramFeed,
  mapGraphMediaToPost,
} from "@/lib/instagramService";

test("extractHashtags and formatTurkishPostDate normalize captions and timestamps", () => {
  const tags = extractHashtags(
    "Yeni hasat #Ceviz #ceviz #Tavas #Denizli #DoğalGıda #KöyÜrünü #Extra7"
  );
  assert.deepEqual(tags, [
    "ceviz",
    "tavas",
    "denizli",
    "doğalgıda",
    "köyürünü",
    "extra7",
  ]);
  assert.equal(formatTurkishPostDate("not-a-date"), "Güncel");
  assert.ok(formatTurkishPostDate("2026-10-05T12:00:00Z").includes("2026"));
});

test("mapGraphMediaToPost uses thumbnail_url for VIDEO and rejects raw non-HTTPS images", () => {
  const videoPost = mapGraphMediaToPost({
    id: "vid-1",
    caption: "Bahçeden video #ceviz",
    media_type: "VIDEO",
    media_url: "https://cdn.example.com/video.mp4",
    thumbnail_url: "https://scontent.cdninstagram.com/thumb.jpg",
    permalink: "https://www.instagram.com/reel/abc/",
  });
  assert.ok(videoPost);
  assert.equal(
    videoPost.imageUrl,
    "https://scontent.cdninstagram.com/thumb.jpg"
  );

  const videoWithoutThumb = mapGraphMediaToPost({
    id: "vid-2",
    media_type: "VIDEO",
    media_url: "https://cdn.example.com/video.mp4",
  });
  assert.equal(videoWithoutThumb, null);
});

test("getInstagramFeed returns curated fallback when token is missing or placeholder", async () => {
  clearInstagramFeedCache();
  const res = await getInstagramFeed({
    env: {
      NODE_ENV: "test",
      INSTAGRAM_ACCESS_TOKEN: "your_instagram_graph_access_token_here",
    },
  });
  assert.equal(res.source, "fallback");
  assert.equal(res.posts.length, INSTAGRAM_POSTS.length);
});

test("getInstagramFeed sends Bearer token for EAA account, caches, and respects cooldown", async () => {
  clearInstagramFeedCache();
  const seenCalls: Array<{ url: string; auth?: string }> = [];

  const mockFetcher = async (input: string, init?: RequestInit) => {
    const headers = (init?.headers ?? {}) as Record<string, string>;
    seenCalls.push({ url: input, auth: headers.Authorization });

    if (input.includes("/me/accounts")) {
      return {
        ok: true,
        status: 200,
        async json() {
          return {
            data: [
              {
                instagram_business_account: {
                  id: "17840000001",
                  username: "pinarlik_dogal_gida_urunleri",
                },
              },
            ],
          };
        },
      };
    }

    return {
      ok: true,
      status: 200,
      async json() {
        return {
          data: [
            {
              id: "ig-live-1",
              caption: "Taze ceviz hasadı #ceviz",
              media_type: "IMAGE",
              media_url: "https://scontent.fbcdn.net/photo.jpg",
              permalink: "https://www.instagram.com/p/test/",
              timestamp: "2026-10-10T10:00:00Z",
            },
          ],
        };
      },
    };
  };

  const t0 = 10_000_000;
  const first = await getInstagramFeed({
    env: { NODE_ENV: "test", INSTAGRAM_ACCESS_TOKEN: "EAA_TEST_TOKEN" },
    fetcher: mockFetcher,
    now: t0,
  });
  assert.equal(first.source, "live");
  assert.equal(first.posts[0]?.id, "ig-live-1");
  assert.equal(seenCalls.length, 2);
  assert.equal(seenCalls[0]?.auth, "Bearer EAA_TEST_TOKEN");
  assert.equal(seenCalls[0]?.url.includes("EAA_TEST_TOKEN"), false);

  // Within 60s cooldown, even forceRefresh=true reuses cache with zero extra calls.
  const cached = await getInstagramFeed({
    forceRefresh: true,
    env: { NODE_ENV: "test", INSTAGRAM_ACCESS_TOKEN: "EAA_TEST_TOKEN" },
    fetcher: mockFetcher,
    now: t0 + 10_000,
  });
  assert.equal(cached.source, "live");
  assert.equal(seenCalls.length, 2);
});
