/* ==========================================================================
   B2light AI — 运行配置（纯静态即用 / 一行切换云端大模型）
   --------------------------------------------------------------------------
   1. 默认留空 apiEndpoint：走纯前端「本地智库引擎」，零 Key、零后端、
      100% 兼容 GitHub Pages、阿里云纯静态 Nginx 与本地 file:// 双击预览。
   2. 接入 Vercel Serverless（/api/chat）或 Cloudflare Worker 后：
      只需把 apiEndpoint 改为你的接口地址，如 "/api/chat" 或
      "https://ai.your-domain.com/api/chat"。
   3. 迁移阿里云大陆 ECS 时：
      - 方案 A（推荐）：静态站放阿里云，apiEndpoint 继续指向 Cloudflare Worker（免费调 Gemini）；
      - 方案 B（纯国内）：在 ECS 启动 deploy/aliyun-server.mjs，apiEndpoint 改为 "/api/chat"。
   ========================================================================== */

(function () {
  "use strict";

  var DEFAULT_CONFIG = {
    // 云端对话接口地址：已接入 Cloudflare Worker 免费 Gemini 代理；留空则回退纯前端本地智库
    apiEndpoint: "https://b2light-ai.bll953811759.workers.dev",

    // 为 false 时，预设问题/项目一键总结也会走云端 Gemini（云端不可用时自动平滑降级到本地智库）
    preferLocalForPresets: false,

    // 云端接口超时时间（毫秒）；超时或报错时自动静默降级为本地智库引擎
    timeoutMs: 20000,

    // 允许站点主人在 AI 窗口右上角设置面板中临时覆盖并测试接口地址（保存在浏览器 localStorage）
    enableEndpointOverride: true,

    // 品牌展示名称
    assistantName: "B2light AI",

    // 本地存储 key
    storageKeyEndpoint: "b2light_ai_endpoint"
  };

  var existing = window.B2LIGHT_AI_CONFIG || {};
  window.B2LIGHT_AI_CONFIG = Object.assign({}, DEFAULT_CONFIG, existing);
})();
