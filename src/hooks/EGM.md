# src/hooks

## Overview
Reusable client-side React hooks encapsulating shared API synchronization and lifecycle state across UI views.

## Interface
- `[useInstagramFeed.ts:UseInstagramFeedResult]` - Return interface `{ posts: InstagramPost[], isLoading: boolean, lastSyncTime: string, refresh: () => Promise<void> }`.
- `[useInstagramFeed.ts:useInstagramFeed]` - Client hook fetching `/api/instagram` on mount with `AbortController` cleanup, exposing static fallback posts immediately and a memoized `refresh()` handler.

## Invariants
- `[useInstagramFeed.ts:useInstagramFeed]` - Initializes `posts` from `INSTAGRAM_POSTS` (`@/data/instagram`) and overwrites state only when `res.ok && data.success && Array.isArray(data.posts) && data.posts.length > 0`.
- `[useInstagramFeed.ts:useInstagramFeed]` - Cancels in-flight initial mount requests with `AbortController` on unmount and ignores `AbortError` rejections.

## Side Effects
- `[useInstagramFeed.ts:useInstagramFeed]` - Executes `GET /api/instagram` via `fetch` on mount and when `refresh()` is called; logs non-abort failures via `console.error`.

## Verification
- Run: `pnpm exec eslint src/hooks/useInstagramFeed.ts`
- Run: `pnpm run build`
