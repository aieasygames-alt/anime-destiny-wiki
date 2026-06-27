// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Cloudflare Pages 需要静态输出
  output: 'static',

  // 站点配置（更新为实际域名）
  site: 'https://anime-destiny.pages.dev',
  base: '/',

  // 集成插件
  integrations: [mdx(), sitemap()],

  // Vite 配置
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Cloudflare Pages 文件大小限制优化
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        output: {
          // 代码分割优化
          manualChunks: (id) => {
            // 第三方库单独分块
            if (id.includes('node_modules')) {
              return 'vendor';
            }
          },
        },
      },
      // CSS 分块
      cssCodeSplit: true,
      // 资源内联（小文件）
      assetsInlineLimit: 4096,
    },
  },
});