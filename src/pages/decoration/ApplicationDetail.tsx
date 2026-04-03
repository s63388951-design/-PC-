import { useParams, useNavigate } from "react-router";
import { Layout } from "../../components/Layout/Layout";
import { StatusTag } from "../../components/common/StatusTag";
import { ArrowLeft, Home, User, Calendar, Phone, FileText, DollarSign, Building2 } from "lucide-react";

// 模拟数据 - 实际应从API获取
const mockApplications = [
  {
    id: "20250001",
    applicationNo: "DEC20250001",
    property: {
      community: "测试三期",
      building: "01栋",
      unit: "1单元",
      room: "4层102房",
    },
    applicant: {
      name: "张三",
      phone: "13333333333",
      isOwner: true,
    },
    decorationInfo: {
      startDate: "2025-07-10",
      endDate: "2025-12-10",
      duration: 90,
      houseType: "精装",
      hasFireWork: false,
      description: "全屋翻新，包括水电改造、墙面翻新、地板更换等",
    },
    hasAgent: false,
    isSelfDecoration: false,
    company: {
      name: "深圳市某某装修公司",
      manager: "李工",
      phone: "13800138000",
    },
    status: "applying",
    fees: {
      total: 2250,
      items: [
        { name: "装修保证金", amount: 2000 },
        { name: "泄洪费", amount: 200 },
        { name: "反光背心租赁费", amount: 50 },
      ],
    },
    createdAt: "2025-07-01",
    updatedAt: "2025-07-01",
  },
  {
    id: "20250002",
    applicationNo: "DEC20250002",
    property: {
      community: "一期",
      building: "05栋",
      unit: "3单元",
      room: "3层0302",
    },
    applicant: {
      name: "李四",
      phone: "13800138000",
      isOwner: true,
    },
    decorationInfo: {
      startDate: "2025-08-01",
      endDate: "2025-10-01",
      duration: 60,
      houseType: "毛坯",
      hasFireWork: true,
      description: "新房装修，包含水电、泥木、油漆等",
    },
    hasAgent: true,
    agent: {
      name: "王代理",
      phone: "13900139000",
    },
    isSelfDecoration: false,
    company: {
      name: "某某装饰工程有限公司",
      manager: "张经理",
      phone: "13700137000",
    },
    status: "pending_pay",
    fees: {
      total: 3150,
      items: [
        { name: "装修保证金", amount: 3000 },
        { name: "泄洪费", amount: 100 },
        { name: "反光背心租赁费", amount: 50 },
      ],
    },
    createdAt: "2025-07-15",
    updatedAt: "2025-07-20",
  },
];

export function ApplicationDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // 实际应从API获取数据
  const application = mockApplications.find((app) => app.id === id) || mockApplications[0];

  return (
    <Layout
      title="申请详情"
      breadcrumbs={[
        { label: "装修管理", path: "/admin/decoration" },
        { label: "装修申请列表", path: "/admin/decoration/applications" },
        { label: "申请详情" },
      ]}
    >
      <div className="max-w-4xl">
        {/* 返回按钮 */}
        <button
          onClick={() => navigate("/admin/decoration/applications")}
          className="flex items-center text-gray-600 hover:text-[#1A1A1A] mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          <span className="text-sm">返回列表</span>
        </button>

        {/* 申请编号和状态 */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[#1A1A1A]">
                申请编号：{application.applicationNo}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                申请时间：{application.createdAt}
              </p>
            </div>
            <StatusTag status={application.status} />
          </div>
        </div>

        {/* 申请信息 */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <Home className="w-5 h-5 text-gray-400" />
            <h3 className="text-base font-semibold text-[#1A1A1A]">申请信息</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-sm text-gray-500">房产信息</span>
              <p className="text-sm text-[#1A1A1A] mt-1">
                {application.property.community}
                {application.property.building}
                {application.property.unit}
                {application.property.room}
              </p>
            </div>
            <div>
              <span className="text-sm text-gray-500">业主</span>
              <p className="text-sm text-[#1A1A1A] mt-1">
                {application.applicant.name} {application.applicant.phone}
              </p>
            </div>
            <div>
              <span className="text-sm text-gray-500">是否委托代理人</span>
              <p className="text-sm text-[#1A1A1A] mt-1">
                {application.hasAgent ? "是" : "否"}
              </p>
            </div>
            {application.hasAgent && application.agent && (
              <>
                <div>
                  <span className="text-sm text-gray-500">委托人姓名</span>
                  <p className="text-sm text-[#1A1A1A] mt-1">
                    {application.agent.name}
                  </p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">委托人联系方式</span>
                  <p className="text-sm text-[#1A1A1A] mt-1">
                    {application.agent.phone}
                  </p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* 装修信息 */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-gray-400" />
            <h3 className="text-base font-semibold text-[#1A1A1A]">装修信息</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-sm text-gray-500">装修时间</span>
              <p className="text-sm text-[#1A1A1A] mt-1">
                {application.decorationInfo.startDate} ~ {application.decorationInfo.endDate}
              </p>
            </div>
            <div>
              <span className="text-sm text-gray-500">施工时长</span>
              <p className="text-sm text-[#1A1A1A] mt-1">
                {application.decorationInfo.duration}天
              </p>
            </div>
            <div>
              <span className="text-sm text-gray-500">房屋类型</span>
              <p className="text-sm text-[#1A1A1A] mt-1">
                {application.decorationInfo.houseType}
              </p>
            </div>
            <div>
              <span className="text-sm text-gray-500">是否涉及动火作业</span>
              <p className="text-sm text-[#1A1A1A] mt-1">
                {application.decorationInfo.hasFireWork ? "是" : "否"}
              </p>
            </div>
            <div className="col-span-2">
              <span className="text-sm text-gray-500">装修说明</span>
              <div className="bg-gray-50 rounded-lg p-3 mt-1">
                <p className="text-sm text-[#1A1A1A]">
                  {application.decorationInfo.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 装修公司信息 */}
        {!application.isSelfDecoration && application.company && (
          <div className="bg-white rounded-lg border border-gray-200 p-6 mb-4">
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="w-5 h-5 text-gray-400" />
              <h3 className="text-base font-semibold text-[#1A1A1A]">装修公司</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-sm text-gray-500">是否自装</span>
                <p className="text-sm text-[#1A1A1A] mt-1">
                  {application.isSelfDecoration ? "是" : "否"}
                </p>
              </div>
              <div>
                <span className="text-sm text-gray-500">装修公司</span>
                <p className="text-sm text-[#1A1A1A] mt-1">
                  {application.company.name}
                </p>
              </div>
              <div>
                <span className="text-sm text-gray-500">装修负责人</span>
                <p className="text-sm text-[#1A1A1A] mt-1">
                  {application.company.manager}
                </p>
              </div>
              <div>
                <span className="text-sm text-gray-500">联系电话</span>
                <p className="text-sm text-[#1A1A1A] mt-1">
                  {application.company.phone}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 费用信息 */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <DollarSign className="w-5 h-5 text-gray-400" />
            <h3 className="text-base font-semibold text-[#1A1A1A]">费用信息</h3>
          </div>
          <div className="space-y-3">
            {application.fees.items.map((fee, index) => (
              <div key={index} className="flex justify-between items-center">
                <span className="text-sm text-gray-500">{fee.name}</span>
                <span className="text-sm text-[#1A1A1A]">
                  ¥{fee.amount.toLocaleString()}
                </span>
              </div>
            ))}
            <div className="border-t border-gray-200 pt-3 mt-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-[#1A1A1A]">合计</span>
                <span className="text-lg font-semibold text-[#E53E3E]">
                  ¥{application.fees.total.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
