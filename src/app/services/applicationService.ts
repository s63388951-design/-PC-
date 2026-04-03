// 数据服务层 - 处理装修申请相关的数据操作
// 开发环境使用 Mock 数据，生产环境调用真实 API

import { isDev } from '../utils/logger';

// 房产信息类型
export interface PropertyInfo {
  property: string;
  owner: string;
  phone: string;
}

// 分享记录类型
export interface ShareRecord {
  shareToken: string;
  applyId: string;
  timestamp: number;
  isUsed: boolean;
}

// 分享验证结果
export interface ShareValidationResult {
  valid: boolean;
  errorMsg?: string;
}

export const applicationService = {
  /**
   * 验证分享链接是否有效
   * @param shareToken 分享令牌
   * @param applyId 申请单ID
   * @param timestamp 时间戳
   * @param applyStatus 当前申请单状态
   */
  async validateShareLink(
    shareToken: string,
    applyId: string,
    timestamp: string,
    applyStatus: string
  ): Promise<ShareValidationResult> {
    if (isDev) {
      // 开发环境使用 localStorage 模拟
      const linkTime = parseInt(timestamp || '0');
      const now = Date.now();
      const twentyFourHours = 24 * 60 * 60 * 1000;

      // 检查链接是否过期（24小时）
      if (now - linkTime > twentyFourHours) {
        return { valid: false, errorMsg: '帮填链接已过期，请重新分享' };
      }

      // 检查申请单状态是否为"申请中"
      if (applyStatus !== 'applying') {
        return { valid: false, errorMsg: '当前流程已不在申请填写状态，帮填链接已失效' };
      }

      // 检查 share_token 是否已被使用
      const usedTokens = JSON.parse(localStorage.getItem('usedShareTokens') || '[]');
      if (usedTokens.includes(shareToken)) {
        return { valid: false, errorMsg: '帮填链接已被使用，无法再次提交' };
      }

      return { valid: true };
    }

    // 生产环境调用真实 API
    try {
      const response = await fetch(`/api/share/validate?token=${shareToken}&applyId=${applyId}&timestamp=${timestamp}`);
      const data = await response.json();
      return {
        valid: data.valid,
        errorMsg: data.errorMsg
      };
    } catch (error) {
      return { valid: false, errorMsg: '验证链接失败，请稍后重试' };
    }
  },

  /**
   * 创建分享记录
   * @param shareToken 分享令牌
   * @param applyId 申请单ID
   */
  async createShareRecord(shareToken: string, applyId: string): Promise<void> {
    if (isDev) {
      // 开发环境使用 localStorage
      const shareRecords = JSON.parse(localStorage.getItem('shareRecords') || '[]');
      shareRecords.push({
        shareToken,
        applyId,
        timestamp: Date.now(),
        isUsed: false
      });
      localStorage.setItem('shareRecords', JSON.stringify(shareRecords));
      return;
    }

    // 生产环境调用真实 API
    await fetch('/api/share/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ shareToken, applyId })
    });
  },

  /**
   * 标记分享链接为已使用
   * @param shareToken 分享令牌
   */
  async markShareTokenAsUsed(shareToken: string): Promise<void> {
    if (isDev) {
      // 开发环境使用 localStorage
      const usedTokens = JSON.parse(localStorage.getItem('usedShareTokens') || '[]');
      usedTokens.push(shareToken);
      localStorage.setItem('usedShareTokens', JSON.stringify(usedTokens));
      return;
    }

    // 生产环境调用真实 API
    await fetch('/api/share/mark-used', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ shareToken })
    });
  },

  /**
   * 获取房产信息
   * @param applyId 申请单ID
   */
  async getPropertyInfo(applyId: string): Promise<PropertyInfo> {
    if (isDev) {
      // 开发环境返回 Mock 数据
      return {
        property: '测试三期01栋1单元4层102房',
        owner: '张三',
        phone: '13333333333'
      };
    }

    // 生产环境调用真实 API
    const response = await fetch(`/api/property/${applyId}`);
    if (!response.ok) {
      throw new Error('获取房产信息失败');
    }
    return response.json();
  },

  /**
   * 提交帮填内容
   * @param shareToken 分享令牌
   * @param formData 表单数据
   */
  async submitHelpFill(shareToken: string, formData: Record<string, unknown>): Promise<void> {
    if (isDev) {
      // 开发环境模拟提交成功
      await this.markShareTokenAsUsed(shareToken);
      return;
    }

    // 生产环境调用真实 API
    const response = await fetch('/api/help-fill/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ shareToken, formData })
    });

    if (!response.ok) {
      throw new Error('提交帮填内容失败');
    }
  }
};
