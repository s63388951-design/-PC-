import { useState, useEffect } from 'react';
import { NavBar } from '../components/NavBar';
import { useNavigate, useLocation } from 'react-router';
import { FileText, Check } from 'lucide-react';

// 协议类型
interface AgreementItem {
  id: string;
  title: string;
  signed: boolean;
}

export function SignPage() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // 协议列表
  const [agreements, setAgreements] = useState<AgreementItem[]>([
    { id: 'commitment', title: '装修承诺书', signed: false },
    { id: 'management', title: '房屋装饰装修管理协议', signed: false },
  ]);

  // 检查是否全部签署
  const allSigned = agreements.every(item => item.signed);

  // 接收从签署页面返回的状态
  useEffect(() => {
    // 检查是否是一次性签署所有协议
    if (location.state?.signedAll) {
      // 将所有协议标记为已签署
      setAgreements(prev => 
        prev.map(item => ({ ...item, signed: true }))
      );
      // 清除 state，避免刷新时重复处理
      window.history.replaceState({}, document.title);
      return;
    }

    // 单独签署某个协议的情况
    const signedId = location.state?.signedId;
    if (signedId) {
      setAgreements(prev => 
        prev.map(item => 
          item.id === signedId ? { ...item, signed: true } : item
        )
      );
      // 清除 state，避免刷新时重复处理
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  // 处理底部按钮点击
  const handleBottomAction = () => {
    if (allSigned) {
      // 全部已签署，跳转到成功/等待审核页面
      navigate('/success');
    } else {
      // 未全部签署，跳转到签署页面
      navigate('/sign-agreement/all');
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F6F8] flex flex-col text-[#333]">
      <NavBar title="装修审核" />
      
      <div className="flex-1 flex flex-col p-4">
        {/* 申请信息 */}
        <div className="bg-white rounded-lg p-4 mb-4 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-[3px] h-[14px] bg-[#1A1A1A] rounded-sm" />
            <span className="text-[14px] font-bold text-[#1A1A1A]">申请信息</span>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center">
              <span className="text-[13px] text-gray-500 w-[70px] shrink-0">房产信息</span>
              <span className="text-[13px] text-[#333]">测试三期01栋1单元4层102房</span>
            </div>
            <div className="flex items-center">
              <span className="text-[13px] text-gray-500 w-[70px] shrink-0">业主</span>
              <span className="text-[13px] text-[#333]">张三 13333333333</span>
            </div>
          </div>
        </div>

        {/* 协议列表 */}
        <div className="space-y-3">
          {agreements.map((agreement) => (
            <div 
              key={agreement.id}
              className={`bg-white rounded-lg p-4 shadow-sm flex items-center justify-between`}
            >
              <div className="flex items-center gap-3">
                {/* 文件图标 */}
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  agreement.signed ? 'bg-green-50' : 'bg-gray-50'
                }`}>
                  {agreement.signed ? (
                    <Check className="w-5 h-5 text-green-500" />
                  ) : (
                    <FileText className="w-5 h-5 text-gray-400" />
                  )}
                </div>
                <span className={`text-[14px] ${agreement.signed ? 'text-gray-500' : 'text-[#333]'}`}>
                  {agreement.title}
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                {agreement.signed ? (
                  <span className="text-[12px] text-green-600">已签署</span>
                ) : (
                  <span className="text-[12px] text-gray-400">待签署</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="bg-white border-t border-gray-100 flex items-center justify-between px-4 py-3 pb-6 shadow-[0_-2px_10px_rgba(0,0,0,0.02)]">
        <button 
          onClick={() => navigate(-1)}
          className="px-6 py-3 rounded-[3px] text-[15px] font-medium text-[#666] bg-[#F5F5F5] hover:bg-gray-200 transition-colors"
        >
          上一页
        </button>
        <button 
          onClick={handleBottomAction}
          className={`flex-1 ml-3 py-3 rounded-[3px] text-[15px] font-medium tracking-wide transition-colors ${
            allSigned 
              ? 'bg-green-600 text-white hover:bg-green-700' 
              : 'bg-[#333] text-white hover:bg-black'
          }`}
        >
          {allSigned ? '提交审核' : '去签订'}
        </button>
      </div>
    </div>
  );
}
