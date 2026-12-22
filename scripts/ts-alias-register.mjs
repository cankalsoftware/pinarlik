/**
 * Content: Preload script that registers `ts-alias-loader.mjs` with Node.js module hooks before running `pnpm test`.
 * Functions: None (top-level `register` call)
 */
import { register } from "node:module";

register("./ts-alias-loader.mjs", import.meta.url);
