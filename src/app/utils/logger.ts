// 日志工具 - 仅在开发环境输出日志
const isDevelopment = import.meta.env.DEV;

export const logger = {
  log: (...args: unknown[]) => {
    if (isDevelopment) {
      console.log('[装修申请]', ...args);
    }
  },
  warn: (...args: unknown[]) => {
    if (isDevelopment) {
      console.warn('[装修申请]', ...args);
    }
  },
  error: (...args: unknown[]) => {
    if (isDevelopment) {
      console.error('[装修申请]', ...args);
    }
    // 生产环境可以发送到错误监控服务
  }
};

// 环境判断工具
export const isDev = isDevelopment;
