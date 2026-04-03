import { NavBar } from "../components/NavBar";
import { useNavigate } from "react-router";
import { Check, Home, User, Calendar, DollarSign, Info, FileText, Building2, Briefcase } from "lucide-react";

export function DetailPage() {
  const navigate = useNavigate();

  // 模拟申请数据 - 与FormPage字段保持一致
  const applicationData = {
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
    
    // 费用相关
    fees: [
      { name: "装修保证金", amount: 2000 },
      { name: "反光背心租赁", amount: 50 },
      { name: "泄洪费", amount: 200 }
    ],
    totalFee: 2250,
    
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
    
    // 协议签署
    status: "审核中",
    agreements: [
      { id: "fire", title: "装修防火责任书", signed: true },
      { id: "commitment", title: "装修承诺书", signed: true }
    ]
  };

  return (
    <div className="min-h-screen bg-[#F5F6F8] flex flex-col text-[#333]">
      <NavBar title="申请详情" />
      
      <div className="flex-1 flex flex-col p-4 pb-24">
        {/* 状态卡片 */}
        <div className="bg-white rounded-lg p-4 mb-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-[3px] h-[14px] bg-[#1A1A1A] rounded-sm" />
              <span className="text-[14px] font-bold text-[#1A1A1A]">申请状态</span>
            </div>
            <span className="text-[14px] text-orange-500 font-medium">{applicationData.status}</span>
          </div>
          <div className="flex items-center gap-2 text-[13px] text-gray-500">
            <Info className="w-4 h-4" />
            <span>审核中，请耐心等待工作人员处理</span>
          </div>
        </div>

        {/* 申请信息 */}
        <div className="bg-white rounded-lg p-4 mb-4 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-[3px] h-[14px] bg-[#1A1A1A] rounded-sm" />
            <span className="text-[14px] font-bold text-[#1A1A1A]">申请信息</span>
          </div>

          <div className="space-y-3">
            <div className="flex items-center">
              <Home className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
              <span className="text-[13px] text-gray-500 w-[100px] shrink-0">房产信息</span>
              <span className="text-[13px] text-[#333] flex-1">{applicationData.property}</span>
            </div>
            <div className="flex items-center">
              <User className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
              <span className="text-[13px] text-gray-500 w-[100px] shrink-0">业主</span>
              <span className="text-[13px] text-[#333] flex-1">{applicationData.owner} {applicationData.phone}</span>
            </div>
            <div className="flex items-center">
              <Briefcase className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
              <span className="text-[13px] text-gray-500 w-[100px] shrink-0">房屋类型</span>
              <span className="text-[13px] text-[#333] flex-1">{applicationData.houseType}</span>
            </div>
          </div>
        </div>

        {/* 装修信息 */}
        <div className="bg-white rounded-lg p-4 mb-4 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-[3px] h-[14px] bg-[#1A1A1A] rounded-sm" />
            <span className="text-[14px] font-bold text-[#1A1A1A]">装修信息</span>
          </div>

          <div className="space-y-3">
            <div className="flex items-center">
              <Info className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
              <span className="text-[13px] text-gray-500 w-[100px] shrink-0">是否涉及动火作业</span>
              <span className="text-[13px] text-[#333] flex-1">{applicationData.hasFireWork}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
              <span className="text-[13px] text-gray-500 w-[100px] shrink-0">开始日期</span>
              <span className="text-[13px] text-[#333] flex-1">{applicationData.startDate}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
              <span className="text-[13px] text-gray-500 w-[100px] shrink-0">结束日期</span>
              <span className="text-[13px] text-[#333] flex-1">{applicationData.endDate}</span>
            </div>
            <div className="flex items-center">
              <Info className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
              <span className="text-[13px] text-gray-500 w-[100px] shrink-0">施工时长</span>
              <span className="text-[13px] text-[#333] flex-1">{applicationData.duration}</span>
            </div>
            <div className="pt-2">
              <span className="text-[13px] text-gray-500 block mb-2 pl-6">装修说明</span>
              <div className="bg-[#F9F9F9] rounded p-3 text-[13px] text-[#333] leading-relaxed ml-6">
                {applicationData.decorationDescription}
              </div>
            </div>
          </div>
        </div>

        {/* 费用相关 */}
        <div className="bg-white rounded-lg p-4 mb-4 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-[3px] h-[14px] bg-[#1A1A1A] rounded-sm" />
            <span className="text-[14px] font-bold text-[#1A1A1A]">费用相关</span>
          </div>
          
          <div className="space-y-2 mb-4">
            {applicationData.fees.map((fee, index) => (
              <div key={index} className="flex justify-between items-center text-[13px]">
                <span className="text-gray-500">{fee.name}</span>
                <span className="text-[#333]">¥{fee.amount}</span>
              </div>
            ))}
          </div>
          
          <div className="border-t border-dashed border-gray-200 pt-3">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1">
                <DollarSign className="w-4 h-4 text-gray-400" />
                <span className="text-[14px] font-medium text-[#333]">预计费用合计</span>
              </div>
              <span className="text-[18px] font-bold text-[#E53E3E]">¥{applicationData.totalFee.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* 施工图纸 */}
        <div className="bg-white rounded-lg p-4 mb-4 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-[3px] h-[14px] bg-[#1A1A1A] rounded-sm" />
            <span className="text-[14px] font-bold text-[#1A1A1A]">施工图纸</span>
          </div>
          
          <div className="flex gap-3">
            <div className="w-20 h-20 bg-gray-100 rounded flex items-center justify-center text-[12px] text-gray-400">
              水电路图
            </div>
            <div className="w-20 h-20 bg-gray-100 rounded flex items-center justify-center text-[12px] text-gray-400">
              平面布置图
            </div>
            <div className="w-20 h-20 bg-gray-100 rounded flex items-center justify-center text-[12px] text-gray-400">
              拆建图
            </div>
          </div>
        </div>

        {/* 委托信息 */}
        {applicationData.isDelegate && (
          <div className="bg-white rounded-lg p-4 mb-4 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-[3px] h-[14px] bg-[#1A1A1A] rounded-sm" />
              <span className="text-[14px] font-bold text-[#1A1A1A]">委托信息</span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center">
                <Info className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
                <span className="text-[13px] text-gray-500 w-[100px] shrink-0">是否委托装修</span>
                <span className="text-[13px] text-[#333] flex-1">{applicationData.isDelegate ? "是" : "否"}</span>
              </div>
              <div className="flex items-center">
                <Briefcase className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
                <span className="text-[13px] text-gray-500 w-[100px] shrink-0">委托主体</span>
                <span className="text-[13px] text-[#333] flex-1">
                  {applicationData.delegateType === 'company' ? '装修公司' : '个人'}
                </span>
              </div>

              {/* 装修公司信息 */}
              {applicationData.delegateType === 'company' && (
                <>
                  <div className="flex items-center">
                    <Building2 className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
                    <span className="text-[13px] text-gray-500 w-[100px] shrink-0">装修公司</span>
                    <span className="text-[13px] text-[#333] flex-1">{applicationData.company.name}</span>
                  </div>
                  <div className="flex items-center">
                    <User className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
                    <span className="text-[13px] text-gray-500 w-[100px] shrink-0">装修负责人</span>
                    <span className="text-[13px] text-[#333] flex-1">{applicationData.company.manager}</span>
                  </div>
                  <div className="flex items-center">
                    <Info className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
                    <span className="text-[13px] text-gray-500 w-[100px] shrink-0">联系电话</span>
                    <span className="text-[13px] text-[#333] flex-1">{applicationData.company.phone}</span>
                  </div>

                  {/* 证书图片 */}
                  <div className="mt-4 pt-4 border-t border-[#F5F5F5]">
                    <span className="text-[13px] text-gray-500 block mb-3 pl-6">装修公司证书</span>
                    <div className="flex gap-3 pl-6">
                      <div className="w-20 h-20 bg-gray-100 rounded flex items-center justify-center text-[12px] text-gray-400">
                        营业执照
                      </div>
                      <div className="w-20 h-20 bg-gray-100 rounded flex items-center justify-center text-[12px] text-gray-400">
                        资质证书
                      </div>
                    </div>
                  </div>

                  {/* 身份证图片 */}
                  <div className="mt-4 pt-4 border-t border-[#F5F5F5]">
                    <span className="text-[13px] text-gray-500 block mb-3 pl-6">装修负责人身份证</span>
                    <div className="flex gap-3 pl-6">
                      <div className="w-20 h-20 bg-gray-100 rounded flex items-center justify-center text-[12px] text-gray-400">
                        人像面
                      </div>
                      <div className="w-20 h-20 bg-gray-100 rounded flex items-center justify-center text-[12px] text-gray-400">
                        国徽面
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* 委托人信息（个人） */}
              {applicationData.delegateType === 'individual' && (
                <>
                  <div className="flex items-center">
                    <User className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
                    <span className="text-[13px] text-gray-500 w-[100px] shrink-0">委托人姓名</span>
                    <span className="text-[13px] text-[#333] flex-1">{applicationData.delegatePerson.name}</span>
                  </div>
                  <div className="flex items-center">
                    <Info className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
                    <span className="text-[13px] text-gray-500 w-[100px] shrink-0">委托人联系方式</span>
                    <span className="text-[13px] text-[#333] flex-1">{applicationData.delegatePerson.phone}</span>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* 协议签署 */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-[3px] h-[14px] bg-[#1A1A1A] rounded-sm" />
            <span className="text-[14px] font-bold text-[#1A1A1A]">协议签署</span>
          </div>
          
          <div className="space-y-3">
            {applicationData.agreements.map((agreement) => (
              <div 
                key={agreement.id}
                className="flex items-center justify-between py-2"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-green-50">
                    <Check className="w-5 h-5 text-green-500" />
                  </div>
                  <span className="text-[14px] text-gray-500">{agreement.title}</span>
                </div>
                <span className="text-[12px] text-green-600">已签署</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-100 px-4 py-3 pb-6 shadow-[0_-2px_10px_rgba(0,0,0,0.02)] flex justify-center">
        <button 
          onClick={() => navigate(-1)}
          className="w-full max-w-[200px] py-2.5 rounded-full text-[14px] font-medium bg-[#333] text-white hover:bg-black transition-colors"
        >
          返回
        </button>
      </div>
    </div>
  );
}
