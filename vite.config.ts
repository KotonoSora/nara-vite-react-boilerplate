import { cloudflare } from "@cloudflare/vite-plugin";
import mdx from "@mdx-js/rollup";
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import mdxMermaid from "mdx-mermaid";
import rehypeHighlight from "rehype-highlight";
import rehypeMathjax from "rehype-mathjax";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import { defineConfig } from "vite";

import type { Options as MdxOptions } from "@mdx-js/rollup";

const mdxOptions: MdxOptions = {
  providerImportSource: "@mdx-js/react",
  remarkPlugins: [
    remarkMath,
    mdxMermaid,
    remarkGfm,
    remarkFrontmatter,
    [remarkMdxFrontmatter, { name: "frontmatter" }],
  ],
  rehypePlugins: [rehypeHighlight, rehypeMathjax],
};

export default defineConfig(() => ({
  build: {
    chunkSizeWarningLimit: 2000,
    rolldownOptions: {
      checks: {
        pluginTimings: false,
      },
    },
    sourcemap: false,
  },
  dev: {
    sourcemap: {
      css: false,
    },
  },
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [
    tailwindcss(),
    mdx(mdxOptions),
    cloudflare({ viteEnvironment: { name: "ssr" } }),
    reactRouter(),
  ],
}));
