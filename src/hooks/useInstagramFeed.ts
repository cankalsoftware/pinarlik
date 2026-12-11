"use client";

import { useCallback, useEffect, useState } from "react";
import { INSTAGRAM_POSTS } from "@/data/instagram";
import type { InstagramPost } from "@/types";

export interface UseInstagramFeedResult {
  posts: InstagramPost[];
  isLoading: boolean;
  lastSyncTime: string;
  refresh: () => Promise<void>;
}

async function fetchInstagramPosts(
  signal?: AbortSignal,
  forceRefresh: boolean = false
): Promise<InstagramPost[] | null> {
  const endpoint = forceRefresh ? "/api/instagram?refresh=1" : "/api/instagram";
  const res = await fetch(endpoint, { signal });
  const data = (await res.json()) as {
    success?: boolean;
    posts?: InstagramPost[];
  };

  if (res.ok && data.success && Array.isArray(data.posts) && data.posts.length > 0) {
    return data.posts;
  }
  return null;
}

/** Synchronize Instagram posts from `/api/instagram` with static initial fallback and manual refresh. */
export function useInstagramFeed(): UseInstagramFeedResult {
  const [posts, setPosts] = useState<InstagramPost[]>(INSTAGRAM_POSTS);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [lastSyncTime, setLastSyncTime] = useState<string>("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadInitialFeed() {
      try {
        const nextPosts = await fetchInstagramPosts(controller.signal);
        if (!controller.signal.aborted && nextPosts) {
          setPosts(nextPosts);
          setLastSyncTime(new Date().toLocaleTimeString("tr-TR"));
        }
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        console.error("Instagram feed initial sync error:", err);
      }
    }

    void loadInitialFeed();
    return () => controller.abort();
  }, []);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    try {
      const nextPosts = await fetchInstagramPosts(undefined, true);
      if (nextPosts) {
        setPosts(nextPosts);
        setLastSyncTime(new Date().toLocaleTimeString("tr-TR"));
      }
    } catch (err: unknown) {
      console.error("Instagram feed refresh error:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { posts, isLoading, lastSyncTime, refresh };
}
