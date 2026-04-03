import { useState, useMemo, useEffect } from "react";
import { NavBar } from "../components/NavBar";
import { FormSection, FormRow, Switch, RadioGroup, UploadBox, TextArea, validatePhoneNumber, MultiImageUpload } from "../components/FormComponents";
import { ChevronDown, ChevronUp, Share2, X } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router";
import { logger, isDev } from "../utils/logger";
import { applicationService, PropertyInfo } from "../services/applicationService";

// 微信小程序 JSSDK 类型声明
declare global {
  interface Window {
    wx?: {
      miniProgram?: {
        postMessage: (data: { data: Record<string, unknown> }) => void;
        navigateTo: (data: { url: string }) => void;
        redirectTo: (data: { url: string }) => void;
        switchTab: (data: { url: string }) => void;
        reLaunch: (data: { url: string }) => void;
        navigateBack: (data?: { delta?: number }) => void;
        getEnv: (callback: (res: { miniprogram: boolean }) => void) => void;
      };
    };
  }
}

// 申请单状态类型
type ApplyStatus = 'applying' | 'processing' | 'reviewing' | 'approved' | 'rejected' | 'paid';

// 分享链接数据结构
interface ShareLinkData {
  shareToken: string;
  applyId: string;
  timestamp: number;
  isUsed: boolean;
}

// 费用配置
const FEE_OPTIONS = [
  { id: 'garbage', label: '建筑垃圾清运', price: 300 },
  { id: 'extinguisher', label: '灭火器租赁', price: 100 },
  { id: 'vest', label: '反光背心租赁', price: 50 },
  { id: 'flood', label: '泄洪费', price: 200 },
  { id: 'sprinkler', label: '消防喷淋(消防栓)管道泄洪', price: 150 },
  { id: 'firepoint', label: '消防末端新增点位', price: 500 },
];

const DEPOSIT_FEE = 2000;

// 弹窗组件
function InfoDialog({ 
  isOpen, 
  onClose, 
  title, 
  children,
  size = 'small'
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  title: string; 
  children: React.ReactNode;
  size?: 'small' | 'large';
}) {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* 遮罩层 */}
      <div 
        className="absolute inset-0 bg-black/50" 
        onClick={onClose}
      />
      
      {/* 弹窗内容 */}
      <div className={`relative bg-white rounded-lg shadow-lg z-10 mx-4 overflow-hidden ${
        size === 'large' ? 'w-full max-w-md max-h-[80vh] flex flex-col' : 'w-[280px]'
      }`}>
        {/* 头部 */}
        <div className={`flex items-center justify-between px-4 py-3 border-b border-gray-100 ${
          size === 'large' ? '' : 'justify-center'
        }`}>
          <h3 className={`text-[16px] font-medium text-[#333] ${size === 'large' ? '' : 'w-full text-center'}`}>
            {title}
          </h3>
          {size === 'large' && (
            <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
              <X className="w-5 h-5 text-gray-500" />
            </button>
          )}
        </div>
        
        {/* 内容 */}
        <div className={`text-[14px] text-gray-600 leading-relaxed ${
          size === 'large' ? 'px-4 py-4 overflow-y-auto flex-1' : 'px-5 py-4 text-center'
        }`}>
          {children}
        </div>
        
        {/* 底部按钮 */}
        <div className={`border-t border-gray-100 ${
          size === 'large' ? 'px-4 py-3' : ''
        }`}>
          <button 
            onClick={onClose}
            className={`text-[#0066CC] text-[15px] font-medium hover:opacity-80 ${
              size === 'large' 
                ? 'w-full py-2' 
                : 'w-full py-3'
            }`}
          >
            我知道了
          </button>
        </div>
      </div>
    </div>
  );
}

// 日期选择弹窗
function DatePickerDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  value
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (date: string) => void;
  title: string;
  value: string;
}) {
  const [selectedDate, setSelectedDate] = useState(value);

  useEffect(() => {
    setSelectedDate(value);
  }, [value, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-lg shadow-lg z-10 mx-4 w-[300px] overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-100 text-center">
          <h3 className="text-[16px] font-medium text-[#333]">{title}</h3>
        </div>
        <div className="p-4">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full p-3 border border-gray-200 rounded text-[14px]"
          />
        </div>
        <div className="flex border-t border-gray-100">
          <button
            onClick={onClose}
            className="flex-1 py-3 text-[15px] text-gray-500 hover:bg-gray-50"
          >
            取消
          </button>
          <div className="w-[1px] bg-gray-100" />
          <button
            onClick={() => {
              onConfirm(selectedDate);
              onClose();
            }}
            className="flex-1 py-3 text-[15px] text-[#0066CC] font-medium hover:bg-gray-50"
          >
            确定
          </button>
        </div>
      </div>
    </div>
  );
}

// 确认弹窗组件
function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-lg shadow-lg z-10 mx-4 w-[280px] overflow-hidden">
        <div className="px-4 py-4 text-center">
          <h3 className="text-[16px] font-medium text-[#333] mb-2">{title}</h3>
          <p className="text-[14px] text-gray-500">{message}</p>
        </div>
        <div className="flex border-t border-gray-100">
          <button
            onClick={onClose}
            className="flex-1 py-3 text-[15px] text-gray-500 hover:bg-gray-50"
          >
            取消
          </button>
          <div className="w-[1px] bg-gray-100" />
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="flex-1 py-3 text-[15px] text-[#0066CC] font-medium hover:bg-gray-50"
          >
            确定
          </button>
        </div>
      </div>
    </div>
  );
}

export function FormPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  // 从 URL 参数判断是否为帮填模式
  const shareToken = searchParams.get('share_token');
  const applyIdFromUrl = searchParams.get('apply_id');
  const timestampFromUrl = searchParams.get('timestamp');
  const isHelpFillMode = Boolean(shareToken && applyIdFromUrl);
  
  // 申请单状态（模拟数据，实际应从后端获取）
  const [applyStatus, setApplyStatus] = useState<ApplyStatus>('applying');
  const [applyId] = useState(applyIdFromUrl || 'APPLY_001');
  
  // 分享相关状态
  const [shareLink, setShareLink] = useState<string>('');
  const [showShareToast, setShowShareToast] = useState(false);
  const [shareErrorMsg, setShareErrorMsg] = useState<string>('');
  const [showShareErrorDialog, setShowShareErrorDialog] = useState(false);
  
  // 表单状态
  const [isDelegate, setIsDelegate] = useState(false);
  const [delegateType, setDelegateType] = useState<'company' | 'individual' | null>(null);
  const [houseType, setHouseType] = useState('毛坯');
  const [isFireWork, setIsFireWork] = useState('否');
  const [isAgreed, setIsAgreed] = useState(false);
  
  // 新增表单字段状态
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [decorationDesc, setDecorationDesc] = useState('');
  
  // 装修公司信息
  const [companyName, setCompanyName] = useState('');
  const [managerName, setManagerName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  
  // 委托人信息（个人）
  const [delegateName, setDelegateName] = useState('');
  const [delegatePhone, setDelegatePhone] = useState('');
  
  // 图片上传状态
  const [drawings, setDrawings] = useState<(File | null)[]>([null, null, null]);
  const [businessLicense, setBusinessLicense] = useState<File | null>(null);
  const [qualificationCert, setQualificationCert] = useState<File | null>(null);
  const [idCardFront, setIdCardFront] = useState<File | null>(null);
  const [idCardBack, setIdCardBack] = useState<File | null>(null);
  
  // 费用相关 - 选中的费用项
  const [selectedFees, setSelectedFees] = useState<string[]>(['vest', 'flood']);
  
  // 费用明细展开状态
  const [isFeeDetailExpanded, setIsFeeDetailExpanded] = useState(true);

  // 委托主体开启时，默认选择装修公司
  useEffect(() => {
    if (isDelegate && !delegateType) {
      setDelegateType('company');
    }
  }, [isDelegate, delegateType]);

  // 弹窗状态
  const [delegateDialogOpen, setDelegateDialogOpen] = useState(false);
  const [durationDialogOpen, setDurationDialogOpen] = useState(false);
  const [guideDialogOpen, setGuideDialogOpen] = useState(false);
  const [startDateDialogOpen, setStartDateDialogOpen] = useState(false);
  const [endDateDialogOpen, setEndDateDialogOpen] = useState(false);
  const [saveConfirmOpen, setSaveConfirmOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<'back' | 'share' | null>(null);

  // 房产信息状态
  const [propertyInfo, setPropertyInfo] = useState<PropertyInfo | null>(null);
  const [propertyLoading, setPropertyLoading] = useState(true);

  // 加载房产信息
  useEffect(() => {
    const loadPropertyInfo = async () => {
      try {
        setPropertyLoading(true);
        const info = await applicationService.getPropertyInfo(applyId);
        setPropertyInfo(info);
      } catch (error) {
        logger.error('获取房产信息失败:', error);
      } finally {
        setPropertyLoading(false);
      }
    };
    loadPropertyInfo();
  }, [applyId]);

  // 帮填链接校验
  useEffect(() => {
    if (isHelpFillMode && shareToken && timestampFromUrl) {
      const validateShareLink = async () => {
        const result = await applicationService.validateShareLink(
          shareToken,
          applyId,
          timestampFromUrl,
          applyStatus
        );

        if (!result.valid && result.errorMsg) {
          setShareErrorMsg(result.errorMsg);
          setShowShareErrorDialog(true);
        }
      };
      validateShareLink();
    }
  }, [isHelpFillMode, shareToken, timestampFromUrl, applyStatus, applyId]);

  // 从 localStorage 恢复表单数据
  useEffect(() => {
    const savedData = localStorage.getItem(`decoration_form_${applyId}`);
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setIsDelegate(parsed.isDelegate ?? false);
        setDelegateType(parsed.delegateType ?? null);
        setHouseType(parsed.houseType ?? '毛坯');
        setIsFireWork(parsed.isFireWork ?? '否');
        setStartDate(parsed.startDate ?? '');
        setEndDate(parsed.endDate ?? '');
        setDecorationDesc(parsed.decorationDesc ?? '');
        setCompanyName(parsed.companyName ?? '');
        setManagerName(parsed.managerName ?? '');
        setContactPhone(parsed.contactPhone ?? '');
        setDelegateName(parsed.delegateName ?? '');
        setDelegatePhone(parsed.delegatePhone ?? '');
        setSelectedFees(parsed.selectedFees ?? ['vest', 'flood']);
        logger.log('已恢复暂存的表单数据');
      } catch (error) {
        logger.error('恢复表单数据失败:', error);
      }
    }
  }, [applyId]);

  // 保存表单数据到 localStorage
  const saveFormData = () => {
    const formData = {
      isDelegate,
      delegateType,
      houseType,
      isFireWork,
      startDate,
      endDate,
      decorationDesc,
      companyName,
      managerName,
      contactPhone,
      delegateName,
      delegatePhone,
      selectedFees,
      savedAt: Date.now()
    };
    localStorage.setItem(`decoration_form_${applyId}`, JSON.stringify(formData));
    logger.log('表单数据已暂存');
  };

  // 清理暂存数据（提交成功后调用）
  const clearSavedFormData = () => {
    localStorage.removeItem(`decoration_form_${applyId}`);
    logger.log('已清理暂存的表单数据');
  };

  // 切换费用选择
  const toggleFee = (feeId: string) => {
    setSelectedFees(prev => 
      prev.includes(feeId) 
        ? prev.filter(id => id !== feeId)
        : [...prev, feeId]
    );
  };

  // 计算费用明细
  const feeDetails = useMemo(() => {
    const selectedFeeItems = FEE_OPTIONS.filter(fee => selectedFees.includes(fee.id));
    const optionalFeesTotal = selectedFeeItems.reduce((sum, fee) => sum + fee.price, 0);
    const total = DEPOSIT_FEE + optionalFeesTotal;
    
    return {
      items: selectedFeeItems,
      deposit: DEPOSIT_FEE,
      total,
      optionalFeesTotal
    };
  }, [selectedFees]);

  // 计算施工时长
  const duration = useMemo(() => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  }, [startDate, endDate]);
  
  // 点击分享按钮 - 显示确认弹窗
  const handleShare = async () => {
    // 仅当状态为"申请中"时才允许分享
    if (applyStatus !== 'applying') {
      setShareErrorMsg('当前流程不在申请填写状态，无法分享');
      setShowShareErrorDialog(true);
      return;
    }

    // 显示确认弹窗
    setPendingAction('share');
    setSaveConfirmOpen(true);
  };

  // 执行实际分享操作
  const executeShare = async () => {
    // 生成 32 位随机字符串作为 share_token
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let token = '';
    for (let i = 0; i < 32; i++) {
      token += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    const timestamp = Date.now();
    const path = `/pages/decoration/apply/help?share_token=${token}&apply_id=${applyId}&timestamp=${timestamp}`;

    // 创建分享记录
    await applicationService.createShareRecord(token, applyId);
    
    // 调用微信小程序分享 API
    if (typeof wx !== 'undefined' && wx.miniProgram) {
      wx.miniProgram.postMessage({
        data: {
          type: 'share',
          title: '帮我填写装修申请表',
          desc: '请帮我查看并协助填写装修申请信息',
          path: path,
          imageUrl: '', // 使用默认截图或指定分享图片
          shareToken: token,
          applyId: applyId
        }
      });
      
      // 显示分享提示
      setShowShareToast(true);
      setTimeout(() => setShowShareToast(false), 3000);
    } else {
      // 非小程序环境，显示提示
      logger.log('分享路径:', path);
      setShowShareToast(true);
      setTimeout(() => setShowShareToast(false), 3000);
    }
  };
  
  // 提交帮填内容
  const submitHelpFill = async () => {
    // 校验申请单状态
    if (applyStatus !== 'applying') {
      setShareErrorMsg('当前流程已不在申请填写状态，提交无效');
      setShowShareErrorDialog(true);
      return;
    }

    try {
      // 提交帮填内容并标记 share_token 为已使用
      if (shareToken) {
        await applicationService.submitHelpFill(shareToken, {
          isDelegate,
          delegateType,
          houseType,
          isFireWork,
          startDate,
          endDate,
          decorationDesc,
          selectedFees,
          companyName,
          managerName,
          contactPhone,
          delegateName,
          delegatePhone
        });
      }

      // 提交成功提示
      alert('帮填内容提交成功！');
      navigate('/');
    } catch (error) {
      logger.error('提交帮填内容失败:', error);
      setShareErrorMsg('提交失败，请稍后重试');
      setShowShareErrorDialog(true);
    }
  };
  
  // 判断左侧流程栏是否可点击（帮填模式下不可点击）
  const isStepClickable = !isHelpFillMode;

  // 处理返回按钮点击 - 显示确认弹窗
  const handleBack = () => {
    setPendingAction('back');
    setSaveConfirmOpen(true);
  };

  // 确认暂存并执行操作
  const confirmSaveAndAction = () => {
    saveFormData();
    if (pendingAction === 'back') {
      navigate(-1);
    } else if (pendingAction === 'share') {
      // 分享操作在 confirmSaveAndAction 后执行
      executeShare();
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] pb-24 text-[#333]">
      <NavBar 
        title={isHelpFillMode ? "帮填申请表" : "填写申请表"} 
        onBack={handleBack}
      />
      
      {/* 帮填模式提示条 */}
      {isHelpFillMode && (
        <div className="bg-[#FFF8E7] border-b border-[#FFE4B5] px-4 py-2.5">
          <p className="text-[13px] text-[#D4A574]">
            您正在帮填装修申请，请仔细核对信息后提交
          </p>
        </div>
      )}

      {/* 开发环境：帮填模式切换按钮（仅在开发环境显示） */}
      {!isHelpFillMode && isDev && (
        <div className="bg-blue-50 border-b border-blue-100 px-4 py-2 flex items-center justify-between">
          <span className="text-[12px] text-blue-600">开发测试：切换到帮填模式</span>
          <button
            onClick={() => navigate(`/apply?share_token=demo_${Date.now()}&apply_id=DEMO_001&timestamp=${Date.now()}`)}
            className="text-[12px] bg-blue-500 text-white px-3 py-1 rounded"
          >
            进入帮填模式
          </button>
        </div>
      )}

      {/* 1. 申请信息 */}
      <FormSection
        title="申请信息"
        extra={
          <span
            className="text-[#0066CC] font-medium cursor-pointer"
            onClick={() => setGuideDialogOpen(true)}
          >
            装修指南
          </span>
        }
      >
        <div className="flex items-start py-3.5 border-b border-[#F5F5F5]">
          <span className="text-[14px] text-gray-500 w-[100px] shrink-0">房产信息</span>
          <span className="text-[14px] text-[#333] leading-snug">
            {propertyLoading ? '加载中...' : (propertyInfo?.property || '暂无信息')}
          </span>
        </div>
        <div className="flex items-center py-3.5 border-b border-[#F5F5F5]">
          <span className="text-[14px] text-gray-500 w-[100px] shrink-0">业主</span>
          <span className="text-[14px] text-[#333]">
            {propertyLoading ? '加载中...' : (propertyInfo ? `${propertyInfo.owner} ${propertyInfo.phone}` : '暂无信息')}
          </span>
        </div>
        <FormRow label="房屋类型" required>
          <RadioGroup options={['毛坯', '精装']} value={houseType} onChange={setHouseType} />
        </FormRow>
      </FormSection>

      {/* 2. 装修信息 */}
      <div className="bg-white mb-2 shadow-sm px-4">
        <FormRow label="是否涉及动火作业" required>
          <RadioGroup options={['是', '否']} value={isFireWork} onChange={setIsFireWork} />
        </FormRow>

        <FormRow 
          label="开始日期" 
          required 
          arrow 
          value={startDate}
          placeholder="请选择开始日期"
          onClick={() => setStartDateDialogOpen(true)}
        />
        <FormRow 
          label="结束日期" 
          required 
          arrow 
          value={endDate}
          placeholder="请选择结束日期"
          onClick={() => setEndDateDialogOpen(true)}
        />
        
        {/* 施工时长 - 带问号弹窗 */}
        <div className="flex items-center min-h-[50px] border-b border-[#F5F5F5] last:border-0">
          <div className="w-[125px] flex items-center gap-1 shrink-0">
            <span className="text-[14px] text-gray-600 whitespace-nowrap">施工时长</span>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className="w-3.5 h-3.5 text-gray-400 cursor-pointer hover:text-gray-600"
              onClick={() => setDurationDialogOpen(true)}
            >
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
              <path d="M12 17h.01"></path>
            </svg>
          </div>
          <div className="flex-1 flex items-center justify-end text-[14px] text-[#333] min-w-0 break-words text-right">
            <span className={duration > 0 ? 'text-[#333]' : 'text-gray-400'}>
              {duration > 0 ? `${duration} 天` : '0 天'}
            </span>
          </div>
        </div>

        <div className="py-4">
          <TextArea
            value={decorationDesc}
            onChange={setDecorationDesc}
            placeholder="装修说明内容请详细说明"
            maxLength={200}
          />
        </div>
      </div>

      {/* 3. 费用相关 + 费用明细（Accordion折叠面板） */}
      <div className="bg-white mb-2 shadow-sm">
        {/* 头部 - 可点击展开/收起 */}
        <div 
          className="flex items-center justify-between px-4 py-4 cursor-pointer"
          onClick={() => setIsFeeDetailExpanded(!isFeeDetailExpanded)}
        >
          <div className="flex items-center gap-2">
            <span className="text-[14px] text-gray-600">费用相关</span>
            <span className="text-[12px] text-gray-400">（已选 {selectedFees.length} 项）</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[14px] font-medium text-[#333]">¥{feeDetails.total.toLocaleString()}</span>
            {isFeeDetailExpanded ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </div>
        </div>
        
        {/* 费用标签选择区 */}
        <div className="px-4 pb-4">
          <div className="flex flex-wrap gap-2.5">
            {FEE_OPTIONS.map(fee => (
              <div 
                key={fee.id}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFee(fee.id);
                }}
                className={`px-3 py-1.5 border rounded-sm text-[13px] cursor-pointer transition-colors ${
                  selectedFees.includes(fee.id) 
                    ? 'bg-[#333] text-white border-[#333]' 
                    : 'border-[#E8E8E8] text-gray-600 hover:border-gray-400'
                }`}
              >
                {fee.label}
              </div>
            ))}
          </div>
        </div>
        
        {/* 费用明细 - 可展开/收起 */}
        <div className={`overflow-hidden transition-all duration-300 ${
          isFeeDetailExpanded ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="border-t border-[#F5F5F5] mx-4 py-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[14px] font-medium text-[#333]">费用明细</span>
              <span className="text-[12px] text-gray-400">装修费用在审核完成后再缴纳</span>
            </div>
            
            <div className="space-y-3">
              {/* 装修保证金 - 固定费用 */}
              <div className="flex justify-between items-center text-[14px]">
                <span className="text-gray-600">装修保证金</span>
                <span className="text-[#333]">¥{feeDetails.deposit.toLocaleString()}</span>
              </div>
              
              {/* 动态费用项 */}
              {feeDetails.items.map(fee => (
                <div key={fee.id} className="flex justify-between items-center text-[14px]">
                  <span className="text-gray-600">{fee.label}</span>
                  <span className="text-[#333]">¥{fee.price}</span>
                </div>
              ))}
              
              {/* 无选中费用时的提示 */}
              {feeDetails.items.length === 0 && (
                <div className="text-[13px] text-gray-400 py-2">
                  请在上方选择需要的服务项目
                </div>
              )}
              
              {/* 分割线 + 总计 */}
              <div className="border-t border-dashed border-gray-200 pt-3 mt-3">
                <div className="flex justify-between items-center">
                  <span className="text-[14px] font-medium text-[#333]">预计费用合计</span>
                  <span className="text-[18px] font-bold text-[#E53E3E]">¥{feeDetails.total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. 施工图纸 */}
      <div className="bg-white mb-2 shadow-sm px-4 pt-4 pb-5">
        <div className="flex items-center gap-1 mb-1">
          <span className="text-[#E53E3E] text-lg leading-none mt-1">*</span>
          <span className="text-[14px] text-gray-600">施工图纸</span>
        </div>
        <p className="text-[11px] text-gray-500 leading-tight mb-4 pr-4">
          (包括但不限于: 水电路分布图、插座分布图、平面布置图、拆建图、电工身份证及电工证等特种作业操作证。选择装修公司装修，相关资料请盖装修单位公章)
        </p>
        
        <MultiImageUpload
          images={drawings}
          onChange={setDrawings}
          maxCount={20}
        />
      </div>

      {/* 5. 是否委托装修 */}
      <div className="bg-white mb-2 shadow-sm px-4">
        <div className="flex items-center min-h-[50px]">
          <div className="w-[125px] flex items-center gap-1 shrink-0">
            <span className="text-[#E53E3E] text-lg leading-none h-[14px] flex items-center mt-1">*</span>
            <span className="text-[14px] text-gray-600 whitespace-nowrap">是否委托装修</span>
          </div>
          <div className="flex-1 flex items-center justify-end text-[14px] text-[#333] min-w-0 break-words text-right">
            <Switch checked={isDelegate} onChange={setIsDelegate} />
          </div>
        </div>
      </div>

      {/* 6. 委托信息 */}
      {isDelegate && (
        <div className="bg-white mb-2 shadow-sm px-4 pb-2">
          {/* 委托主体选择 */}
          <FormRow label="委托主体" required>
            <RadioGroup 
              options={['装修公司', '个人']} 
              value={delegateType === 'company' ? '装修公司' : delegateType === 'individual' ? '个人' : ''} 
              onChange={(val) => setDelegateType(val === '装修公司' ? 'company' : 'individual')} 
            />
          </FormRow>
          
          {/* 选择装修公司时显示的字段 */}
          {delegateType === 'company' && (
            <>
              <FormRow 
                label="装修公司" 
                required 
                value={companyName}
                onChange={setCompanyName}
                placeholder="请输入装修公司名称"
              />
              <FormRow 
                label="装修负责人" 
                required 
                value={managerName}
                onChange={setManagerName}
                placeholder="请输入负责人姓名"
              />
              
              <div className="py-4 border-b border-[#F5F5F5]">
                <div className="flex items-center gap-1 mb-3">
                  <span className="text-[#E53E3E] text-lg leading-none mt-1">*</span>
                  <span className="text-[14px] text-gray-600">装修公司证书 <span className="text-gray-400 text-[12px]">(加盖公章)</span></span>
                </div>
                <div className="flex gap-4">
                  <UploadBox 
                    label="上传营业执照"
                    onImageSelect={setBusinessLicense}
                    onRemove={() => setBusinessLicense(null)}
                  />
                  <UploadBox 
                    label="上传资质证书"
                    onImageSelect={setQualificationCert}
                    onRemove={() => setQualificationCert(null)}
                  />
                </div>
              </div>

              <div className="py-4 border-b border-[#F5F5F5]">
                <div className="flex items-center gap-1 mb-3">
                  <span className="text-[#E53E3E] text-lg leading-none mt-1">*</span>
                  <span className="text-[14px] text-gray-600">装修负责人身份证</span>
                </div>
                <div className="flex gap-4">
                  <UploadBox 
                    label="身份证人像面"
                    onImageSelect={setIdCardFront}
                    onRemove={() => setIdCardFront(null)}
                  />
                  <UploadBox 
                    label="身份证国徽面"
                    onImageSelect={setIdCardBack}
                    onRemove={() => setIdCardBack(null)}
                  />
                </div>
              </div>
              
              <FormRow 
                label="联系电话" 
                required 
                value={contactPhone}
                onChange={setContactPhone}
                placeholder="请输入联系人电话"
                type="tel"
                validate={validatePhoneNumber}
              />
            </>
          )}
          
          {/* 选择个人时显示的字段 */}
          {delegateType === 'individual' && (
            <>
              <FormRow 
                label="委托人姓名" 
                required 
                value={delegateName}
                onChange={setDelegateName}
                placeholder="请输入委托人姓名"
              />
              <FormRow 
                label="委托人联系方式" 
                required 
                value={delegatePhone}
                onChange={setDelegatePhone}
                placeholder="请输入委托人联系方式"
                type="tel"
                validate={validatePhoneNumber}
              />
            </>
          )}
        </div>
      )}

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 max-w-md w-full bg-[#F7F8FA] flex flex-col z-10">
        <div className="bg-white border-t border-gray-100 flex items-center px-4 py-3 shadow-[0_-2px_10px_rgba(0,0,0,0.02)]">
          {/* 分享按钮 - 仅在非帮填模式且状态为"申请中"时显示 */}
          {!isHelpFillMode && applyStatus === 'applying' && (
            <div 
              className="flex flex-col items-center mr-6 cursor-pointer text-[#333] hover:text-[#666] transition-colors"
              onClick={handleShare}
            >
              <Share2 className="w-5 h-5 mb-0.5 stroke-[1.5px]" />
              <span className="text-[10px]">分享<br/>填写</span>
            </div>
          )}
          
          <div className="flex-1 flex items-center gap-1.5">
            <span className="text-[14px] text-[#333]">预计费用：</span>
            <span className="text-[18px] font-medium text-[#E53E3E]">¥{feeDetails.total.toLocaleString()}</span>
          </div>

          {/* 根据模式显示不同按钮 */}
          {isHelpFillMode ? (
            <button 
              onClick={submitHelpFill}
              className="bg-[#333] text-white px-5 py-3 rounded-[3px] text-[15px] font-medium tracking-wide"
            >
              提交帮填内容
            </button>
          ) : (
            <button 
              onClick={() => navigate('/sign')}
              className="bg-[#333] text-white px-5 py-3 rounded-[3px] text-[15px] font-medium tracking-wide"
            >
              保存并进入下一步
            </button>
          )}
        </div>
      </div>
      
      {/* 分享成功提示 Toast */}
      {showShareToast && (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black/80 text-white px-6 py-4 rounded-lg z-50">
          <p className="text-[14px]">请点击右上角分享按钮发送给好友</p>
          <p className="text-[12px] text-gray-300 mt-1">24小时内有效</p>
        </div>
      )}
      
      {/* 分享错误提示弹窗 */}
      {showShareErrorDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div 
            className="absolute inset-0 bg-black/50" 
            onClick={() => setShowShareErrorDialog(false)}
          />
          <div className="relative bg-white rounded-lg shadow-lg z-10 mx-4 w-[280px]">
            <div className="px-5 py-4 text-center">
              <p className="text-[15px] text-[#333]">{shareErrorMsg}</p>
            </div>
            <div className="border-t border-gray-100">
              <button 
                onClick={() => setShowShareErrorDialog(false)}
                className="w-full py-3 text-[#0066CC] text-[15px] font-medium"
              >
                我知道了
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 弹窗：是否委托代理人 */}
      <InfoDialog
        isOpen={delegateDialogOpen}
        onClose={() => setDelegateDialogOpen(false)}
        title="是否委托代理人"
      >
        <p>委托代理人后代表授权给代理人全权处理房屋装修相关事项</p>
      </InfoDialog>

      {/* 弹窗：装修时长 */}
      <InfoDialog
        isOpen={durationDialogOpen}
        onClose={() => setDurationDialogOpen(false)}
        title="装修时长"
      >
        <p>装修最长时限为90天，若需延期，请与管家沟通</p>
      </InfoDialog>

      {/* 弹窗：装修指南（房屋装饰装修管理协议） */}
      <InfoDialog
        isOpen={guideDialogOpen}
        onClose={() => setGuideDialogOpen(false)}
        title="房屋装饰装修管理协议（住宅）"
        size="large"
      >
        <div className="space-y-4 text-[13px] text-gray-700">
          <p className="font-medium">(一)甲方权利与义务</p>
          <ol className="list-decimal pl-4 space-y-2">
            <li>甲方已详细阅读并保证遵守乙方相关装修制度的各项条款及内容，包括但不限于本协议。</li>
            <li>甲方应按照本协议的相关约定缴纳相关费用，拒不履行的需承担违约责任。</li>
            <li>在装修期间，甲方向乙方提出必要的协助要求，乙方应在力所能及的范围内予以帮助。</li>
            <li>为保障物业的安全合法使用，确定以下所述内容为本小区业主在装修活动中的禁止行为，物业服务中心安排人员进行装修巡查，发现有以下所述内容情况后告知相应业主并作调解工作，必要时物业服务中心及受害方可以此将禁止行为的实施人及所涉房屋业主视为违约并提起诉讼：</li>
          </ol>
          <ol className="list-decimal pl-4 space-y-1">
            <li>以任何形式改动房屋建筑主体和承重结构。</li>
            <li>擅自改动、暗藏燃气管道设施。</li>
            <li>砸、凿、拆、更改外墙、承重墙、天花、地面、楼板、任意毗邻部位。</li>
            <li>扩大外墙、承重墙上原有的门窗尺寸，拆除连接阳台的墙体、门窗。</li>
            <li>刨凿、重击顶板、外墙内侧及排烟管道，不经穿管直接埋设电线或改线。</li>
            <li>将没有防水要求的房间或者阳台改为卫生间、厨房间。</li>
            <li>超负荷增加楼面静荷载，包括在室内砌墙、超负荷吊顶、安装大型灯具、铺设大理石地板等。</li>
            <li>在公共通道堆放垃圾。</li>
            <li>在房产登记（无房产证可以房屋买卖合同约定为参考）以外的公共部位安装太阳能热水器、天线等任何性质的设备设施。</li>
          </ol>
        </div>
      </InfoDialog>

      {/* 日期选择弹窗 - 开始日期 */}
      <DatePickerDialog
        isOpen={startDateDialogOpen}
        onClose={() => setStartDateDialogOpen(false)}
        onConfirm={(date) => setStartDate(date)}
        title="选择开始日期"
        value={startDate}
      />

      {/* 日期选择弹窗 - 结束日期 */}
      <DatePickerDialog
        isOpen={endDateDialogOpen}
        onClose={() => setEndDateDialogOpen(false)}
        onConfirm={(date) => setEndDate(date)}
        title="选择结束日期"
        value={endDate}
      />

      {/* 暂存确认弹窗 */}
      <ConfirmDialog
        isOpen={saveConfirmOpen}
        onClose={() => setSaveConfirmOpen(false)}
        onConfirm={confirmSaveAndAction}
        title="暂存表单数据"
        message="是否暂存当前填写的表单数据？暂存后下次进入可自动恢复。"
      />
    </div>
  );
}
