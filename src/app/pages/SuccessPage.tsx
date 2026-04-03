import { NavBar } from "../components/NavBar";
import { useNavigate } from "react-router";
import { useState } from "react";
import { X, AlertCircle } from "lucide-react";

// 确认对话框组件
function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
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
      {/* 遮罩层 */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* 弹窗内容 */}
      <div className="relative bg-white rounded-lg shadow-lg z-10 mx-4 w-[300px] overflow-hidden">
        {/* 头部 */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-orange-500" />
            <h3 className="text-[16px] font-medium text-[#333]">{title}</h3>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* 内容 */}
        <div className="px-4 py-4 text-[14px] text-gray-600 leading-relaxed">
          {message}
        </div>

        {/* 底部按钮 */}
        <div className="flex border-t border-gray-100">
          <button
            onClick={onClose}
            className="flex-1 py-3 text-[15px] text-gray-600 hover:bg-gray-50 transition-colors border-r border-gray-100"
          >
            再想想
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-3 text-[15px] text-[#E53E3E] font-medium hover:bg-gray-50 transition-colors"
          >
            确认取消
          </button>
        </div>
      </div>
    </div>
  );
}

// 取消成功提示组件
function CancelSuccessToast({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* 遮罩层 */}
      <div className="absolute inset-0 bg-black/50" />

      {/* 弹窗内容 */}
      <div className="relative bg-white rounded-lg shadow-lg z-10 mx-4 w-[280px] overflow-hidden">
        {/* 内容 */}
        <div className="px-4 py-6 text-center">
          <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-6 h-6 text-green-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h3 className="text-[16px] font-medium text-[#333] mb-2">
            取消申请成功
          </h3>
          <p className="text-[13px] text-gray-500">
            您的装修申请已取消
          </p>
        </div>

        {/* 底部按钮 */}
        <div className="border-t border-gray-100 px-4 py-3">
          <button
            onClick={onClose}
            className="w-full py-2 text-[15px] text-[#0066CC] font-medium hover:opacity-80"
          >
            我知道了
          </button>
        </div>
      </div>
    </div>
  );
}

export function SuccessPage() {
  const navigate = useNavigate();
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [showCancelSuccess, setShowCancelSuccess] = useState(false);

  // 处理取消申请
  const handleCancelClick = () => {
    setShowConfirmDialog(true);
  };

  // 确认取消
  const handleConfirmCancel = () => {
    setShowConfirmDialog(false);
    // 这里可以调用API取消申请
    // await cancelApplication();
    setShowCancelSuccess(true);
  };

  // 取消成功后返回首页
  const handleCancelSuccessClose = () => {
    setShowCancelSuccess(false);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] flex flex-col relative text-[#333]">
      <NavBar title="装修审核" />

      <div className="flex-1 flex flex-col items-center pt-16 px-4">
        {/* Illustration */}
        <div className="relative w-48 h-48 mb-8 flex justify-center">
          {/* Simple minimal SVG illustration inspired by the screenshot */}
          <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
            {/* Ground */}
            <line x1="40" y1="150" x2="160" y2="150" stroke="#333" strokeWidth="1" />
            {/* Tree stick */}
            <line x1="100" y1="150" x2="100" y2="80" stroke="#ccc" strokeWidth="2" />
            <line x1="100" y1="120" x2="110" y2="110" stroke="#ccc" strokeWidth="2" />
            {/* Tree top */}
            <circle cx="100" cy="70" r="45" fill="#EAEAEA" />
            {/* Birds */}
            <path d="M50 50 Q 55 45 60 50 Q 65 45 70 50" stroke="#333" strokeWidth="1.5" fill="none" />
            <path d="M140 60 Q 143 57 146 60 Q 149 57 152 60" stroke="#333" strokeWidth="1.5" fill="none" />
            <path d="M130 90 Q 133 87 136 90 Q 139 87 142 90" stroke="#333" strokeWidth="1.5" fill="none" />
            {/* Person sleeping under tree */}
            <path d="M95 150 C 95 130, 115 130, 115 150 Z" fill="#2C3248" />
            <circle cx="105" cy="130" r="10" fill="#B29C82" />
            {/* Zzz */}
            <text x="120" y="145" fontSize="8" fill="#999">z</text>
            <text x="125" y="135" fontSize="10" fill="#999">Z</text>
            <text x="132" y="125" fontSize="12" fill="#999">Z</text>
          </svg>
        </div>

        {/* Status Text */}
        <h2 className="text-[20px] font-medium text-[#1A1A1A] mb-3 tracking-wider">备案已提交</h2>
        <p className="text-[14px] text-gray-500 mb-10 tracking-wide">审核中，请耐心等待</p>

        {/* Details Card */}
        <div className="w-full">
          <h3 className="text-[15px] font-bold text-[#1A1A1A] mb-3 border-l-4 border-[#1A1A1A] pl-2">
            申请详情
          </h3>

          <div className="bg-white rounded-sm shadow-sm">
            <div className="p-5 space-y-4 border-b border-[#F5F5F5]">
              <div className="flex justify-between items-center text-[14px]">
                <span className="text-gray-500">装修房屋</span>
                <span className="text-[#333]">三期01栋1单元4层0402</span>
              </div>
              <div className="flex justify-between items-center text-[14px]">
                <span className="text-gray-500">装修时间</span>
                <span className="text-[#333]">25年07月10日 ~ 25年12月10日</span>
              </div>
              <div className="flex justify-between items-center text-[14px]">
                <span className="text-gray-500">申请人</span>
                <span className="text-[#333]">严建文（业主）</span>
              </div>
              <div className="flex justify-between items-center text-[14px]">
                <span className="text-gray-500">房屋类型</span>
                <span className="text-[#333]">精装</span>
              </div>
              <div className="flex justify-between items-center text-[14px]">
                <span className="text-gray-500">预计费用</span>
                <span className="text-[#333]">¥2,250</span>
              </div>
            </div>

            <button
              onClick={() => navigate("/detail")}
              className="w-full py-3.5 text-center text-[14px] text-gray-600 hover:bg-gray-50 transition-colors"
            >
              查看详情
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="p-4 mt-auto mb-6 w-full">
        <button
          onClick={handleCancelClick}
          className="w-full bg-white text-[#333] border border-gray-200 py-3 rounded-sm text-[15px] font-medium shadow-sm hover:bg-gray-50"
        >
          取消申请
        </button>
      </div>

      {/* 确认取消对话框 */}
      <ConfirmDialog
        isOpen={showConfirmDialog}
        onClose={() => setShowConfirmDialog(false)}
        onConfirm={handleConfirmCancel}
        title="确认取消申请"
        message="取消申请后，您需要重新提交装修申请。确定要取消吗？"
      />

      {/* 取消成功提示 */}
      <CancelSuccessToast
        isOpen={showCancelSuccess}
        onClose={handleCancelSuccessClose}
      />
    </div>
  );
}
