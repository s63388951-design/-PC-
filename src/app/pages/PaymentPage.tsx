import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { NavBar } from "../components/NavBar";

// 支付方式类型
interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
}

// 模拟支付数据
const paymentData = {
  id: "11",
  totalAmount: 321.01,
  details: [
    { name: "装修保证金", amount: 152.00 },
    { name: "XXX费用", amount: 129.11 }
  ]
};

// 支付方式列表
const paymentMethods: PaymentMethod[] = [
  {
    id: "alipay",
    name: "支付宝",
    icon: "https://gw.alipayobjects.com/mdn/member_frontWeb/afts/img/A*oRlnSYAsgYQAAAAAAAAAAABkARQnAQ"
  },
  {
    id: "wechat",
    name: "微信支付",
    icon: "https://res.wx.qq.com/a/wx_fed/assets/res/NTI4MWU5.ico"
  },
  {
    id: "unionpay",
    name: "银联(微信)支付",
    icon: "https://www.unionpay.com/upweb/images/upi/logo.png"
  }
];

export function PaymentPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [selectedMethod, setSelectedMethod] = useState<string>("alipay");

  const handlePay = () => {
    // 模拟支付成功，返回首页
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col text-[#333]">
      <NavBar title="支付" />

      {/* 支付金额 */}
      <div className="bg-white px-4 py-6 mb-2">
        <p className="text-[14px] text-gray-500 text-center mb-2">支付金额</p>
        <p className="text-[32px] font-bold text-[#E53E3E] text-center">
          ¥{paymentData.totalAmount.toFixed(2)}
        </p>
      </div>

      {/* 价格明细 */}
      <div className="bg-white px-4 py-4 mb-2">
        <h3 className="text-[14px] text-gray-500 mb-4">价格明细</h3>
        <div className="space-y-3">
          {paymentData.details.map((item, index) => (
            <div key={index} className="flex justify-between items-center text-[14px]">
              <span className="text-gray-600">{item.name}</span>
              <span className="text-[#333]">¥{item.amount.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 支付方式 */}
      <div className="bg-white px-4 py-4 flex-1">
        <h3 className="text-[14px] text-gray-500 mb-4">支付方式</h3>
        <div className="space-y-1">
          {paymentMethods.map((method) => (
            <div
              key={method.id}
              onClick={() => setSelectedMethod(method.id)}
              className="flex items-center justify-between py-4 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                {/* 支付方式图标 */}
                <img 
                  src={method.icon} 
                  alt={method.name}
                  className="w-6 h-6 object-contain"
                  onError={(e) => {
                    // 图片加载失败时显示首字母
                    (e.target as HTMLImageElement).style.display = 'none';
                    (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                  }}
                />
                <div className="w-6 h-6 rounded bg-blue-500 text-white flex items-center justify-center text-[12px] font-bold hidden">
                  {method.name.charAt(0)}
                </div>
                <span className="text-[15px] text-[#333]">{method.name}</span>
              </div>
              
              {/* 选择圆圈 */}
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                  selectedMethod === method.id
                    ? "border-[#FFB800] bg-[#FFB800]"
                    : "border-gray-300"
                }`}
              >
                {selectedMethod === method.id && (
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 底部支付按钮 */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white px-4 py-4">
        <button
          onClick={handlePay}
          className="w-full py-3.5 rounded-sm text-[16px] font-medium text-white bg-[#333] hover:bg-black transition-colors"
        >
          立即支付 ¥{paymentData.totalAmount.toFixed(2)}
        </button>
      </div>
    </div>
  );
}
