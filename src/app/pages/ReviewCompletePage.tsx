import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { NavBar } from "../components/NavBar";
import { ChevronUp, ChevronDown, X, Check, Home, User, Calendar, DollarSign, Info, FileText, Building2 } from "lucide-react";

// 调整项类型
type ChangeType = 'text' | 'boolean' | 'image' | 'date';

interface AdjustmentItem {
  field: string;
  type: ChangeType;
  oldValue?: string;
  newValue?: string;
  oldLabel?: string;
  newLabel?: string;
}

// 完整的原始申请数据 - 根据新表单字段结构调整
const originalApplicationData = {
  // 申请信息
  property: "测试三期01栋1单元4层102房",
  owner: "张三",
  phone: "13333333333",
  houseType: "精装",
  
  // 装修信息
  hasFireWork: "否",
  startDate: "2025年07月10日",
  endDate: "2025年12月10日",
  duration: "90天",
  decorationDescription: "全屋翻新，包括水电改造、墙面翻新、地板更换等",
  
  // 图纸与资质
  fireRating: "无需等级",
  fireApproval: "不需要",
  
  // 委托信息
  isDelegate: true,
  delegateType: "company", // 'company' | 'individual'
  
  // 装修公司信息
  company: {
    name: "深圳市某某装修公司",
    manager: "李工",
    phone: "13800138000"
  },
  
  // 委托人信息（个人）
  delegatePerson: {
    name: "李四",
    phone: "13800138001"
  },
  
  // 费用相关
  fees: [
    { name: "装修保证金", amount: 2000 },
    { name: "泄洪费", amount: 200 },
    { name: "反光背心租赁费", amount: 50 }
  ],
  totalFee: 2250,
  
  // 其他说明
  otherDescription: "请避开周末施工",
  
  // 协议签署
  agreements: [
    { id: "fire", title: "装修防火责任书", signed: true },
    { id: "commitment", title: "装修承诺书", signed: true }
  ]
};

// 模拟审核完成数据 - 根据新表单字段结构调整
const reviewCompleteData = {
  id: "11",
  property: "测试三期01栋1单元4层102房",
  owner: "张三",
  phone: "13333333333",
  reviewDate: "2025-11-03",
  reviewComment: "这个是意见这个是意见这个是意见这个是意见这个是意见这个是意见这个是意见这个是意见这个是意见",
  adjustments: {
    hasAdjustment: true,
    items: [
      // ========== 申请信息类 ==========
      // 1. 房产信息 - 文本变更
      {
        field: "房产信息",
        type: "text" as ChangeType,
        oldValue: "测试三期01栋1单元4层102房",
        newValue: "测试三期01栋1单元4层103房"
      },
      // 2. 业主姓名 - 文本变更
      {
        field: "业主姓名",
        type: "text" as ChangeType,
        oldValue: "张三",
        newValue: "张三丰"
      },
      // 3. 业主手机号 - 文本变更
      {
        field: "业主手机号",
        type: "text" as ChangeType,
        oldValue: "13333333333",
        newValue: "13333333334"
      },
      // 4. 房屋类型 - 选项变更
      {
        field: "房屋类型",
        type: "text" as ChangeType,
        oldValue: "毛坯",
        newValue: "精装"
      },

      // ========== 装修信息类 ==========
      // 5. 是否涉及动火作业 - 布尔值变更
      {
        field: "是否涉及动火作业",
        type: "boolean" as ChangeType,
        oldLabel: "否",
        newLabel: "是"
      },
      // 6. 开始日期 - 日期变更
      {
        field: "开始日期",
        type: "date" as ChangeType,
        oldValue: "2025-07-10",
        newValue: "2025-07-15"
      },
      // 7. 结束日期 - 日期变更
      {
        field: "结束日期",
        type: "date" as ChangeType,
        oldValue: "2025-12-10",
        newValue: "2025-12-15"
      },
      // 8. 装修说明 - 文本变更
      {
        field: "装修说明",
        type: "text" as ChangeType,
        oldValue: "全屋翻新，包括水电改造",
        newValue: "全屋翻新，包括水电改造、墙面翻新、地板更换等"
      },

      // ========== 图纸与资质类 ==========
      // 9. 建筑防火等级 - 选项变更
      {
        field: "建筑防火等级",
        type: "text" as ChangeType,
        oldValue: "无需等级",
        newValue: "A级防火"
      },
      // 10. 消防验收备案 - 布尔值变更
      {
        field: "消防验收备案",
        type: "boolean" as ChangeType,
        oldLabel: "不需要",
        newLabel: "需要"
      },
      // 11. 施工图纸 - 图片变更
      {
        field: "施工图纸",
        type: "image" as ChangeType,
        oldLabel: "原图片",
        newLabel: "新图片"
      },

      // ========== 委托信息类 ==========
      // 12. 是否委托装修 - 布尔值变更
      {
        field: "是否委托装修",
        type: "boolean" as ChangeType,
        oldLabel: "否",
        newLabel: "是"
      },
      // 13. 委托主体 - 选项变更
      {
        field: "委托主体",
        type: "text" as ChangeType,
        oldValue: "个人",
        newValue: "装修公司"
      },

      // ========== 装修公司信息类（委托主体=公司时） ==========
      // 14. 装修公司名称 - 文本变更
      {
        field: "装修公司",
        type: "text" as ChangeType,
        oldValue: "原装修公司",
        newValue: "深圳市某某装修公司"
      },
      // 15. 装修负责人 - 文本变更
      {
        field: "装修负责人",
        type: "text" as ChangeType,
        oldValue: "张三",
        newValue: "李工"
      },
      // 16. 营业执照 - 图片变更
      {
        field: "营业执照",
        type: "image" as ChangeType,
        oldLabel: "原图片",
        newLabel: "新图片"
      },
      // 17. 资质证书 - 图片变更
      {
        field: "资质证书",
        type: "image" as ChangeType,
        oldLabel: "原图片",
        newLabel: "新图片"
      },
      // 18. 负责人身份证-人像面 - 图片变更
      {
        field: "身份证人像面",
        type: "image" as ChangeType,
        oldLabel: "原图片",
        newLabel: "新图片"
      },
      // 19. 负责人身份证-国徽面 - 图片变更
      {
        field: "身份证国徽面",
        type: "image" as ChangeType,
        oldLabel: "原图片",
        newLabel: "新图片"
      },
      // 20. 联系电话 - 文本变更
      {
        field: "联系电话",
        type: "text" as ChangeType,
        oldValue: "13800138000",
        newValue: "13800138001"
      },

      // ========== 委托人信息类（委托主体=个人时） ==========
      // 21. 委托人姓名 - 文本变更
      {
        field: "委托人姓名",
        type: "text" as ChangeType,
        oldValue: "李四",
        newValue: "王五"
      },
      // 22. 委托人联系方式 - 文本变更
      {
        field: "委托人联系方式",
        type: "text" as ChangeType,
        oldValue: "13800138001",
        newValue: "13800138002"
      },

      // ========== 费用信息类 ==========
      // 23. 装修保证金 - 金额变更
      {
        field: "装修保证金",
        type: "text" as ChangeType,
        oldValue: "¥1,800",
        newValue: "¥2,000"
      },
      // 24. 泄洪费 - 金额变更
      {
        field: "泄洪费",
        type: "text" as ChangeType,
        oldValue: "¥150",
        newValue: "¥200"
      },
      // 25. 反光背心租赁费 - 金额变更
      {
        field: "反光背心租赁费",
        type: "text" as ChangeType,
        oldValue: "¥30",
        newValue: "¥50"
      },

      // ========== 其他说明类 ==========
      // 26. 其他装修说明 - 文本变更
      {
        field: "其他装修说明",
        type: "text" as ChangeType,
        oldValue: "无",
        newValue: "请避开周末施工"
      }
    ] as AdjustmentItem[]
  },
  fees: [
    { name: "装修保证金", amount: 2000 },
    { name: "泄洪费", amount: 200 },
    { name: "反光背心租赁费", amount: 50 }
  ],
  totalAmount: 2250
};

// 调整项渲染组件
function AdjustmentRow({ item }: { item: AdjustmentItem }) {
  const renderChange = () => {
    switch (item.type) {
      case 'boolean':
        return (
          <span className="text-[14px]">
            <span className="text-gray-500">{item.oldLabel}</span>
            <span className="text-gray-400 mx-1">-&gt;</span>
            <span className="text-[#E53E3E]">{item.newLabel}</span>
          </span>
        );
      case 'image':
        return (
          <span className="text-[14px] text-[#E53E3E]">
            变更了图片
          </span>
        );
      case 'date':
      case 'text':
      default:
        return (
          <span className="text-[14px]">
            <span className="text-gray-500">{item.oldValue}</span>
            <span className="text-gray-400 mx-1">-&gt;</span>
            <span className="text-[#E53E3E]">{item.newValue}</span>
          </span>
        );
    }
  };

  return (
    <div className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
      <span className="text-[14px] text-gray-600">{item.field}</span>
      {renderChange()}
    </div>
  );
}

// 取消申请确认弹窗
function CancelDialog({
  isOpen,
  onClose,
  onConfirm
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-lg shadow-lg z-10 mx-4 w-[300px] overflow-hidden">
        <div className="px-4 py-5 text-center">
          <h3 className="text-[17px] font-medium text-[#333] mb-3">我不装修了</h3>
          <p className="text-[14px] text-gray-500 leading-relaxed">
            已提交的申请取消后需重新发起流程，请谨慎操作。
          </p>
        </div>
        <div className="flex border-t border-gray-100">
          <button
            onClick={onClose}
            className="flex-1 py-3.5 text-[16px] text-gray-600 hover:bg-gray-50 transition-colors border-r border-gray-100"
          >
            关闭
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-3.5 text-[16px] text-[#333] font-medium hover:bg-gray-50 transition-colors"
          >
            确认取消
          </button>
        </div>
      </div>
    </div>
  );
}

// 申请详情抽屉 - 从底部滑出
function ApplicationDetailDrawer({
  isOpen,
  onClose
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* 遮罩层 */}
      <div 
        className="absolute inset-0 bg-black/50 transition-opacity" 
        onClick={onClose} 
      />
      {/* 抽屉内容 - 从底部滑出 */}
      <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-xl shadow-lg z-10 max-h-[85vh] overflow-hidden flex flex-col animate-slide-up">
        {/* 头部 */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 shrink-0">
          <h3 className="text-[16px] font-medium text-[#333]">申请详情</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        
        {/* 内容 - 可滚动 */}
        <div className="flex-1 overflow-y-auto p-4 pb-8">
          {/* 申请信息 */}
          <div className="mb-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-[3px] h-[14px] bg-[#1A1A1A] rounded-sm" />
              <span className="text-[14px] font-bold text-[#1A1A1A]">申请信息</span>
            </div>
            <div className="space-y-2 pl-2">
              <div className="flex items-center">
                <Home className="w-4 h-4 text-gray-400 mr-2" />
                <span className="text-[13px] text-gray-500 w-[100px] shrink-0">房产信息</span>
                <span className="text-[13px] text-[#333]">{originalApplicationData.property}</span>
              </div>
              <div className="flex items-center">
                <User className="w-4 h-4 text-gray-400 mr-2" />
                <span className="text-[13px] text-gray-500 w-[100px] shrink-0">业主</span>
                <span className="text-[13px] text-[#333]">{originalApplicationData.owner} {originalApplicationData.phone}</span>
              </div>
            </div>
          </div>

          {/* 装修信息 */}
          <div className="mb-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-[3px] h-[14px] bg-[#1A1A1A] rounded-sm" />
              <span className="text-[14px] font-bold text-[#1A1A1A]">装修信息</span>
            </div>
            <div className="space-y-2 pl-2">
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-gray-500">是否涉及动火作业</span>
                <span className="text-[13px] text-[#333]">{originalApplicationData.hasFireWork}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 text-gray-400 mr-2" />
                <span className="text-[13px] text-gray-500 w-[100px] shrink-0">开始日期</span>
                <span className="text-[13px] text-[#333]">{originalApplicationData.startDate}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 text-gray-400 mr-2" />
                <span className="text-[13px] text-gray-500 w-[100px] shrink-0">结束日期</span>
                <span className="text-[13px] text-[#333]">{originalApplicationData.endDate}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-gray-500">施工时长</span>
                <span className="text-[13px] text-[#333]">{originalApplicationData.duration}</span>
              </div>
              <div className="pt-1">
                <span className="text-[13px] text-gray-500 block mb-2">装修说明</span>
                <div className="bg-[#F9F9F9] rounded p-3 text-[13px] text-[#333] leading-relaxed">
                  {originalApplicationData.decorationDescription}
                </div>
              </div>
            </div>
          </div>

          {/* 图纸与资质 */}
          <div className="mb-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-[3px] h-[14px] bg-[#1A1A1A] rounded-sm" />
              <span className="text-[14px] font-bold text-[#1A1A1A]">图纸与资质</span>
            </div>
            <div className="space-y-2 pl-2">
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-gray-500">建筑防火等级</span>
                <span className="text-[13px] text-[#333]">{originalApplicationData.fireRating}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-gray-500">消防验收备案</span>
                <span className="text-[13px] text-[#333]">{originalApplicationData.fireApproval}</span>
              </div>
            </div>
          </div>

          {/* 施工图纸 */}
          <div className="mb-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-[3px] h-[14px] bg-[#1A1A1A] rounded-sm" />
              <span className="text-[14px] font-bold text-[#1A1A1A]">施工图纸</span>
            </div>
            <div className="flex gap-3 pl-2">
              <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center text-[11px] text-gray-400">
                水电路图
              </div>
              <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center text-[11px] text-gray-400">
                平面图
              </div>
              <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center text-[11px] text-gray-400">
                拆建图
              </div>
            </div>
          </div>

          {/* 委托信息 */}
          {originalApplicationData.isDelegate && (
            <div className="mb-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-[3px] h-[14px] bg-[#1A1A1A] rounded-sm" />
                <span className="text-[14px] font-bold text-[#1A1A1A]">委托信息</span>
              </div>
              <div className="space-y-2 pl-2">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] text-gray-500">是否委托装修</span>
                  <span className="text-[13px] text-[#333]">{originalApplicationData.isDelegate ? "是" : "否"}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] text-gray-500">委托主体</span>
                  <span className="text-[13px] text-[#333]">
                    {originalApplicationData.delegateType === 'company' ? '装修公司' : '个人'}
                  </span>
                </div>
                
                {/* 装修公司信息 */}
                {originalApplicationData.delegateType === 'company' && (
                  <>
                    <div className="flex items-center">
                      <Building2 className="w-4 h-4 text-gray-400 mr-2" />
                      <span className="text-[13px] text-gray-500 w-[100px] shrink-0">装修公司</span>
                      <span className="text-[13px] text-[#333]">{originalApplicationData.company.name}</span>
                    </div>
                    <div className="flex items-center">
                      <User className="w-4 h-4 text-gray-400 mr-2" />
                      <span className="text-[13px] text-gray-500 w-[100px] shrink-0">装修负责人</span>
                      <span className="text-[13px] text-[#333]">{originalApplicationData.company.manager}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] text-gray-500">联系电话</span>
                      <span className="text-[13px] text-[#333]">{originalApplicationData.company.phone}</span>
                    </div>
                    
                    {/* 证书图片 */}
                    <div className="mt-3">
                      <span className="text-[13px] text-gray-500 block mb-2">装修公司证书</span>
                      <div className="flex gap-2">
                        <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center text-[11px] text-gray-400">
                          营业执照
                        </div>
                        <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center text-[11px] text-gray-400">
                          资质证书
                        </div>
                      </div>
                    </div>
                    
                    {/* 身份证图片 */}
                    <div className="mt-3">
                      <span className="text-[13px] text-gray-500 block mb-2">装修负责人身份证</span>
                      <div className="flex gap-2">
                        <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center text-[11px] text-gray-400">
                          人像面
                        </div>
                        <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center text-[11px] text-gray-400">
                          国徽面
                        </div>
                      </div>
                    </div>
                  </>
                )}
                
                {/* 委托人信息（个人） */}
                {originalApplicationData.delegateType === 'individual' && (
                  <>
                    <div className="flex items-center">
                      <User className="w-4 h-4 text-gray-400 mr-2" />
                      <span className="text-[13px] text-gray-500 w-[100px] shrink-0">委托人姓名</span>
                      <span className="text-[13px] text-[#333]">{originalApplicationData.delegatePerson.name}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] text-gray-500">委托人联系方式</span>
                      <span className="text-[13px] text-[#333]">{originalApplicationData.delegatePerson.phone}</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* 其他说明 */}
          {originalApplicationData.otherDescription && (
            <div className="mb-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-[3px] h-[14px] bg-[#1A1A1A] rounded-sm" />
                <span className="text-[14px] font-bold text-[#1A1A1A]">其他说明</span>
              </div>
              <div className="pl-2">
                <div className="bg-[#F9F9F9] rounded p-3 text-[13px] text-[#333] leading-relaxed">
                  {originalApplicationData.otherDescription}
                </div>
              </div>
            </div>
          )}

          {/* 协议签署 */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-[3px] h-[14px] bg-[#1A1A1A] rounded-sm" />
              <span className="text-[14px] font-bold text-[#1A1A1A]">协议签署</span>
            </div>
            <div className="space-y-2 pl-2">
              {originalApplicationData.agreements.map((agreement) => (
                <div 
                  key={agreement.id}
                  className="flex items-center justify-between py-1"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-green-50">
                      <Check className="w-4 h-4 text-green-500" />
                    </div>
                    <span className="text-[13px] text-gray-500">{agreement.title}</span>
                  </div>
                  <span className="text-[12px] text-green-600">已签署</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 添加滑入动画样式
const slideUpAnimation = `
  @keyframes slide-up {
    from {
      transform: translateY(100%);
    }
    to {
      transform: translateY(0);
    }
  }
  .animate-slide-up {
    animation: slide-up 0.3s ease-out;
  }
`;

export function ReviewCompletePage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isAdjustmentExpanded, setIsAdjustmentExpanded] = useState(false);
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [showDetailDialog, setShowDetailDialog] = useState(false);

  const handleCancel = () => {
    setShowCancelDialog(true);
  };

  const handleConfirmCancel = () => {
    setShowCancelDialog(false);
    navigate("/");
  };

  const handlePay = () => {
    navigate(`/payment/${id || reviewCompleteData.id}`);
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] flex flex-col text-[#333] pb-24">
      <NavBar title="装修备案" />

      <div className="flex-1 flex flex-col p-3">
        {/* 申请信息 */}
        <div className="bg-white rounded-sm p-4 mb-3 shadow-sm relative">
          {/* 审核已通过印章 */}
          <div className="absolute top-4 right-4 w-16 h-16 rounded-full border-2 border-red-400 flex items-center justify-center transform rotate-12 opacity-50">
            <span className="text-red-400 text-[11px] font-bold">审核已通过</span>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <div className="w-[3px] h-[14px] bg-[#1A1A1A] rounded-sm" />
            <span className="text-[15px] font-bold text-[#1A1A1A]">申请信息</span>
          </div>

          <div className="space-y-3">
            <div className="flex items-start">
              <span className="text-[14px] text-gray-500 w-[100px] shrink-0">房产信息</span>
              <span className="text-[14px] text-[#333] leading-snug">{reviewCompleteData.property}</span>
            </div>
            <div className="flex items-center">
              <span className="text-[14px] text-gray-500 w-[100px] shrink-0">业主</span>
              <span className="text-[14px] text-[#333]">{reviewCompleteData.owner} {reviewCompleteData.phone}</span>
            </div>
          </div>
        </div>

        {/* 申请详情卡片 - 简化版，去掉预计费用 */}
        <div className="bg-white rounded-sm p-4 mb-3 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-[3px] h-[14px] bg-[#1A1A1A] rounded-sm" />
            <span className="text-[15px] font-bold text-[#1A1A1A]">申请详情</span>
          </div>

          <div className="space-y-3 mb-4">
            <div className="flex items-center justify-between">
              <span className="text-[14px] text-gray-500">装修房屋</span>
              <span className="text-[14px] text-[#333]">{originalApplicationData.property}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[14px] text-gray-500">装修时间</span>
              <span className="text-[14px] text-[#333]">{originalApplicationData.startDate} ~ {originalApplicationData.endDate}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[14px] text-gray-500">申请人</span>
              <span className="text-[14px] text-[#333]">{originalApplicationData.owner}（业主）</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[14px] text-gray-500">房屋类型</span>
              <span className="text-[14px] text-[#333]">{originalApplicationData.houseType}</span>
            </div>
          </div>

          {/* 查看详情按钮 */}
          <button
            onClick={() => setShowDetailDialog(true)}
            className="w-full py-3 text-[14px] text-[#333] border border-gray-200 rounded-sm hover:bg-gray-50 transition-colors"
          >
            查看详情
          </button>
        </div>

        {/* 管家调整内容 */}
        {reviewCompleteData.adjustments.hasAdjustment && (
          <div className="bg-white rounded-sm mb-3 shadow-sm overflow-hidden">
            <div
              className="flex items-center justify-between px-4 py-3 cursor-pointer"
              onClick={() => setIsAdjustmentExpanded(!isAdjustmentExpanded)}
            >
              <div className="flex items-center gap-2">
                <div className="w-[3px] h-[14px] bg-[#1A1A1A] rounded-sm" />
                <span className="text-[15px] font-bold text-[#1A1A1A]">管家调整内容</span>
                <span className="text-[12px] text-orange-500 ml-1">管家有调整内容，点击展开查看</span>
              </div>
              {isAdjustmentExpanded ? (
                <ChevronUp className="w-4 h-4 text-gray-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-gray-400" />
              )}
            </div>
            
            {isAdjustmentExpanded && (
              <div className="px-4 pb-2 border-t border-gray-100">
                <div className="pt-2">
                  {reviewCompleteData.adjustments.items.map((item, index) => (
                    <AdjustmentRow key={index} item={item} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 审批意见 */}
        <div className="bg-white rounded-sm p-4 mb-3 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-[3px] h-[14px] bg-[#1A1A1A] rounded-sm" />
              <span className="text-[15px] font-bold text-[#1A1A1A]">审批意见</span>
            </div>
            <span className="text-[13px] text-gray-400">{reviewCompleteData.reviewDate}</span>
          </div>
          <p className="text-[14px] text-gray-600 leading-relaxed">
            {reviewCompleteData.reviewComment}
          </p>
        </div>

        {/* 费用清单 */}
        <div className="bg-white rounded-sm p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-[3px] h-[14px] bg-[#1A1A1A] rounded-sm" />
            <span className="text-[15px] font-bold text-[#1A1A1A]">费用清单</span>
          </div>

          <div className="space-y-3 mb-4">
            {reviewCompleteData.fees.map((fee, index) => (
              <div key={index} className="flex justify-between items-center text-[14px]">
                <span className="text-gray-500">{fee.name}</span>
                <span className="text-[#333]">¥{fee.amount.toLocaleString()}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-100 pt-3">
            <div className="flex justify-between items-center">
              <span className="text-[14px] text-gray-500">合计</span>
              <span className="text-[18px] font-bold text-[#E53E3E]">
                ¥{reviewCompleteData.totalAmount.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 底部操作栏 */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-100 px-4 py-3 flex items-center gap-3">
        <button
          onClick={handleCancel}
          className="flex-1 py-3 rounded-sm text-[15px] text-gray-500 hover:text-gray-700 transition-colors"
        >
          我不装修了
        </button>
        <button
          onClick={handlePay}
          className="flex-1 py-3 rounded-sm text-[15px] font-medium text-white bg-[#333] hover:bg-black transition-colors"
        >
          去缴纳费用
        </button>
      </div>

      {/* 取消申请弹窗 */}
      <CancelDialog
        isOpen={showCancelDialog}
        onClose={() => setShowCancelDialog(false)}
        onConfirm={handleConfirmCancel}
      />

      {/* 申请详情抽屉 */}
      <ApplicationDetailDrawer
        isOpen={showDetailDialog}
        onClose={() => setShowDetailDialog(false)}
      />
      
      {/* 注入动画样式 */}
      <style>{slideUpAnimation}</style>
    </div>
  );
}
