import { useState, useMemo } from "react";
import { Layout } from "../../components/Layout/Layout";
import { SearchForm, SearchFilters } from "../../components/common/SearchForm";
import { DataTable, Column, Pagination } from "../../components/common/DataTable";
import { StatusTag } from "../../components/common/StatusTag";
import { 
  Eye, 
  ArrowLeft, 
  Home, 
  User, 
  Calendar, 
  Phone, 
  FileText, 
  DollarSign, 
  Building2, 
  X,
  Clock,
  Info,
  Wrench,
  Briefcase,
  UserCheck,
  Paintbrush,
  Hourglass,
  DoorOpen,
  Flame,
  StickyNote,
  Receipt,
  Calculator
} from "lucide-react";
import { Sheet, SheetContent } from "../../app/components/ui/sheet";

// 模拟数据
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
  {
    id: "20250003",
    applicationNo: "DEC20250003",
    property: {
      community: "二期",
      building: "03栋",
      unit: "2单元",
      room: "5层0501",
    },
    applicant: {
      name: "王五",
      phone: "13900139000",
      isOwner: true,
    },
    decorationInfo: {
      startDate: "2025-06-01",
      endDate: "2025-08-01",
      duration: 60,
      houseType: "精装",
      hasFireWork: false,
    },
    status: "completed",
    fees: {
      total: 1800,
      items: [
        { name: "装修保证金", amount: 1500 },
        { name: "泄洪费", amount: 200 },
        { name: "反光背心租赁费", amount: 100 },
      ],
    },
    createdAt: "2025-05-20",
    updatedAt: "2025-08-05",
  },
  {
    id: "20250004",
    applicationNo: "DEC20250004",
    property: {
      community: "四期",
      building: "08栋",
      unit: "1单元",
      room: "2层0201",
    },
    applicant: {
      name: "赵六",
      phone: "13700137000",
      isOwner: true,
    },
    decorationInfo: {
      startDate: "2025-03-01",
      endDate: "2025-05-01",
      duration: 60,
      houseType: "毛坯",
      hasFireWork: false,
    },
    status: "cancelled",
    fees: {
      total: 0,
      items: [],
    },
    createdAt: "2025-02-15",
    updatedAt: "2025-02-20",
  },
  {
    id: "20250005",
    applicationNo: "DEC20250005",
    property: {
      community: "五期",
      building: "12栋",
      unit: "3单元",
      room: "7层0701",
    },
    applicant: {
      name: "钱七",
      phone: "13600136000",
      isOwner: false,
    },
    decorationInfo: {
      startDate: "2025-08-15",
      endDate: "2025-11-15",
      duration: 90,
      houseType: "精装",
      hasFireWork: false,
    },
    status: "processing",
    fees: {
      total: 2500,
      items: [
        { name: "装修保证金", amount: 2000 },
        { name: "泄洪费", amount: 300 },
        { name: "反光背心租赁费", amount: 200 },
      ],
    },
    createdAt: "2025-07-25",
    updatedAt: "2025-07-26",
  },
  {
    id: "20250006",
    applicationNo: "DEC20250006",
    property: {
      community: "六期",
      building: "15栋",
      unit: "2单元",
      room: "6层0602",
    },
    applicant: {
      name: "孙八",
      phone: "13500135000",
      isOwner: true,
    },
    decorationInfo: {
      startDate: "2025-05-10",
      endDate: "2025-07-10",
      duration: 60,
      houseType: "精装",
      hasFireWork: false,
    },
    status: "reviewing",
    fees: {
      total: 2100,
      items: [
        { name: "装修保证金", amount: 1800 },
        { name: "泄洪费", amount: 200 },
        { name: "反光背心租赁费", amount: 100 },
      ],
    },
    createdAt: "2025-04-20",
    updatedAt: "2025-04-25",
  },
];

const projectMap: Record<string, string> = {
  "测试三期": "p4",
  "一期": "p5",
  "二期": "p6",
  "四期": "p7",
  "五期": "p8",
  "六期": "p9",
};

export function ApplicationList() {
  const [filters, setFilters] = useState<SearchFilters>({
    keyword: "",
    status: "",
    project: "",
    dateRange: { start: "", end: "" },
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<typeof mockApplications[0] | null>(null);

  // 筛选数据
  const filteredData = useMemo(() => {
    return mockApplications.filter((item) => {
      // 项目筛选
      if (filters.project) {
        const itemProjectId = projectMap[item.property.community];
        if (itemProjectId !== filters.project) {
          return false;
        }
      }

      // 关键词筛选
      if (filters.keyword) {
        const keyword = filters.keyword.toLowerCase();
        const matchKeyword =
          item.applicant.name.toLowerCase().includes(keyword) ||
          item.applicant.phone.includes(keyword) ||
          `${item.property.community}${item.property.building}${item.property.unit}${item.property.room}`.includes(keyword);
        if (!matchKeyword) return false;
      }

      // 状态筛选
      if (filters.status && item.status !== filters.status) {
        return false;
      }

      // 日期筛选
      if (filters.dateRange.start && item.createdAt < filters.dateRange.start) {
        return false;
      }
      if (filters.dateRange.end && item.createdAt > filters.dateRange.end) {
        return false;
      }

      return true;
    });
  }, [filters]);

  // 分页数据
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, currentPage, pageSize]);

  const handleSearch = () => {
    setCurrentPage(1);
  };

  const handleReset = () => {
    setFilters({
      keyword: "",
      status: "",
      project: "",
      dateRange: { start: "", end: "" },
    });
    setCurrentPage(1);
  };

  const handleViewDetail = (record: (typeof mockApplications)[0]) => {
    setSelectedRecord(record);
    setIsDrawerOpen(true);
  };

  const columns: Column<(typeof mockApplications)[0]>[] = [
    {
      key: "applicationNo",
      title: "申请编号",
      width: "130px",
    },
    {
      key: "project",
      title: "项目",
      width: "150px",
      render: (record) => record.property.community,
    },
    {
      key: "property",
      title: "房产信息",
      width: "200px",
      render: (record) => (
        <span className="truncate block" style={{ maxWidth: '180px' }}>
          {record.property.building}
          {record.property.unit}
          {record.property.room}
        </span>
      ),
    },
    {
      key: "applicant",
      title: "申请人",
      width: "130px",
      render: (record) => (
        <div>
          <div className="font-medium">{record.applicant.name}</div>
          <div className="text-gray-500 text-xs">{record.applicant.phone}</div>
        </div>
      ),
    },
    {
      key: "createdAt",
      title: "申请时间",
      width: "100px",
    },
    {
      key: "decorationInfo",
      title: "装修时间",
      width: "170px",
      render: (record) => (
        <span className="text-xs">
          {record.decorationInfo.startDate} ~ {record.decorationInfo.endDate}
        </span>
      ),
    },
    {
      key: "status",
      title: "状态",
      width: "90px",
      render: (record) => <StatusTag status={record.status} />,
    },
    {
      key: "fees",
      title: "预计费用",
      width: "100px",
      render: (record) => (
        <span className="font-medium">
          ¥{record.fees.total.toLocaleString()}
        </span>
      ),
    },
    {
      key: "action",
      title: "操作",
      width: "80px",
      render: (record) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleViewDetail(record);
          }}
          className="flex items-center text-blue-600 hover:text-blue-800 text-sm"
        >
          <Eye className="w-4 h-4 mr-1" />
          查看
        </button>
      ),
    },
  ];

  const renderDetailContent = () => {
    if (!selectedRecord) return null;
    
    const application = {
      ...selectedRecord,
      decorationInfo: {
        ...selectedRecord.decorationInfo,
        description: "全屋翻新，包括水电改造、墙面翻新、地板更换等",
      },
      hasAgent: false,
      isSelfDecoration: false,
      company: {
        name: "深圳市某某装修公司",
        manager: "李工",
        phone: "13800138000",
      },
    };

    // 状态样式映射
    const statusStyles: Record<string, { badgeClass: string; text: string }> = {
      applying: { badgeClass: 'bg-blue-500/20 text-white', text: '审核中' },
      pending_pay: { badgeClass: 'bg-amber-500/20 text-white', text: '待缴费' },
      processing: { badgeClass: 'bg-blue-500/20 text-white', text: '施工中' },
      reviewing: { badgeClass: 'bg-blue-500/20 text-white', text: '验收中' },
      completed: { badgeClass: 'bg-green-500/20 text-white', text: '已完成' },
      cancelled: { badgeClass: 'bg-red-500/20 text-white', text: '已取消' },
    };

    const statusConfig = statusStyles[application.status] || statusStyles.applying;

    return (
      <div className="h-full flex flex-col bg-gray-50">
        {/* 抽屉头部 */}
        <div className="border-b border-gray-200 px-6 py-4 bg-white shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#2563EB] to-[#1d4ed8] flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-lg font-semibold text-gray-900 truncate">装修申请详情</div>
                <p className="text-xs text-gray-400 mt-0.5 truncate">Decoration Application Details</p>
              </div>
            </div>
            <button
              onClick={() => setIsDrawerOpen(false)}
              className="w-9 h-9 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors shrink-0 ml-4"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {/* 状态头部卡片 - 渐变色背景 */}
          <div className="relative bg-gradient-to-br from-[#2563EB] to-[#1d4ed8] rounded-2xl p-6 mb-5 text-white overflow-hidden shadow-lg">
            {/* 装饰圆形 */}
            <div className="absolute -top-16 -right-8 w-64 h-64 rounded-full bg-white/10"></div>
            <div className="absolute -bottom-10 right-8 w-44 h-44 rounded-full bg-white/5"></div>
            
            <div className="relative z-10">
              {/* 状态标签 */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-sm font-medium mb-4">
                {statusConfig.text.includes('已完成') && <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>}
                {statusConfig.text.includes('审核中') && <span className="w-2 h-2 rounded-full bg-blue-300 animate-pulse"></span>}
                {statusConfig.text.includes('待缴费') && <span className="w-2 h-2 rounded-full bg-amber-300 animate-pulse"></span>}
                {statusConfig.text.includes('施工中') && <span className="w-2 h-2 rounded-full bg-blue-300 animate-pulse"></span>}
                {statusConfig.text.includes('验收中') && <span className="w-2 h-2 rounded-full bg-blue-300 animate-pulse"></span>}
                {statusConfig.text.includes('已取消') && <span className="w-2 h-2 rounded-full bg-red-300"></span>}
                {statusConfig.text}
              </div>
              
              <div className="text-sm opacity-90 mb-1">申请编号</div>
              <div className="text-2xl font-bold tracking-wide mb-3">{application.applicationNo}</div>
              <div className="text-sm opacity-90 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                提交时间：{application.createdAt}
              </div>
            </div>
          </div>

          {/* 单列卡片布局 */}
          <div className="flex flex-col gap-5">
            {/* 申请信息卡片 */}
            <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100 bg-gradient-to-r from-white to-gray-50">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                  <Info className="w-4 h-4 text-[#2563EB]" />
                </div>
                <h3 className="font-semibold text-gray-800">申请信息</h3>
              </div>
              <div className="p-5">
                <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                  <div className="min-w-0">
                    <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                      <Building2 className="w-3 h-3 text-gray-400 shrink-0" />
                      <span>项目名称</span>
                    </div>
                    <div className="text-sm font-medium text-gray-900">{application.property.community}</div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                      <Home className="w-3 h-3 text-gray-400 shrink-0" />
                      <span>房产信息</span>
                    </div>
                    <div className="text-sm font-medium text-gray-900">
                      {application.property.building}{application.property.unit}{application.property.room}
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                      <User className="w-3 h-3 text-gray-400 shrink-0" />
                      <span>业主姓名</span>
                    </div>
                    <div className="text-sm font-medium text-gray-900">{application.applicant.name}</div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                      <User className="w-3 h-3 text-gray-400 shrink-0" />
                      <span>委托代理人</span>
                    </div>
                    <div className="text-sm font-medium">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-blue-50 text-[#2563EB]">
                        {application.hasAgent ? "是" : "否"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 装修信息卡片 */}
            <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100 bg-gradient-to-r from-white to-gray-50">
                <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center shrink-0">
                  <Paintbrush className="w-4 h-4 text-amber-600" />
                </div>
                <h3 className="font-semibold text-gray-800">装修信息</h3>
              </div>
              <div className="p-5">
                <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                  <div className="min-w-0">
                    <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-gray-400 shrink-0" />
                      <span>装修时间</span>
                    </div>
                    <div className="text-sm font-medium text-gray-900">
                      {application.decorationInfo.startDate} 至 {application.decorationInfo.endDate}
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                      <Hourglass className="w-3 h-3 text-gray-400 shrink-0" />
                      <span>施工时长</span>
                    </div>
                    <div className="text-sm font-medium text-gray-900">{application.decorationInfo.duration}天</div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                      <DoorOpen className="w-3 h-3 text-gray-400 shrink-0" />
                      <span>房屋类型</span>
                    </div>
                    <div className="text-sm font-medium text-gray-900">{application.decorationInfo.houseType}</div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                      <Flame className="w-3 h-3 text-gray-400 shrink-0" />
                      <span>是否动火</span>
                    </div>
                    <div className="text-sm font-medium">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ${application.decorationInfo.hasFireWork ? 'bg-amber-50 text-amber-600' : 'bg-gray-100 text-gray-600'}`}>
                        {application.decorationInfo.hasFireWork ? "是" : "否"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mt-5">
                  <div className="text-xs text-gray-500 mb-2 flex items-center gap-1">
                    <StickyNote className="w-3 h-3 text-gray-400 shrink-0" />
                    <span>装修说明</span>
                  </div>
                  <div className="text-sm text-gray-600 leading-relaxed bg-gray-50 rounded-lg p-4">
                    {application.decorationInfo.description}
                  </div>
                </div>
              </div>
            </div>

            {/* 装修公司信息卡片 */}
            {!application.isSelfDecoration && application.company && (
              <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100 bg-gradient-to-r from-white to-gray-50">
                  <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center shrink-0">
                    <Building2 className="w-4 h-4 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-gray-800">装修公司信息</h3>
                </div>
                <div className="p-5">
                  <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                    <div className="min-w-0">
                      <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                        <Wrench className="w-3 h-3 text-gray-400 shrink-0" />
                        <span>是否自装</span>
                      </div>
                      <div className="text-sm font-medium">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-blue-50 text-[#2563EB]">
                          {application.isSelfDecoration ? "是" : "否"}
                        </span>
                      </div>
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                        <Briefcase className="w-3 h-3 text-gray-400 shrink-0" />
                        <span>装修公司</span>
                      </div>
                      <div className="text-sm font-medium text-gray-900">{application.company.name}</div>
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                        <UserCheck className="w-3 h-3 text-gray-400 shrink-0" />
                        <span>负责人</span>
                      </div>
                      <div className="text-sm font-medium text-gray-900">{application.company.manager}</div>
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                        <Phone className="w-3 h-3 text-gray-400 shrink-0" />
                        <span>联系电话</span>
                      </div>
                      <div className="text-sm font-medium text-gray-900">{application.company.phone}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 费用信息卡片 */}
            <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100 bg-gradient-to-r from-white to-gray-50">
                <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
                  <Receipt className="w-4 h-4 text-red-600" />
                </div>
                <h3 className="font-semibold text-gray-800">费用信息</h3>
              </div>
              <div className="p-5">
                <div className="mb-4">
                  {application.fees.items.map((fee, index) => (
                    <div key={index} className="flex justify-between items-center py-3 border-b border-dashed border-gray-200 last:border-0">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded bg-gray-100 flex items-center justify-center">
                          <span className="text-xs text-gray-500">{index + 1}</span>
                        </div>
                        <span className="text-sm text-gray-600">{fee.name}</span>
                      </div>
                      <span className="text-sm font-semibold text-gray-900">¥{fee.amount.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between items-center pt-4 border-t-2 border-gray-200">
                  <div className="flex items-center gap-2 text-base font-semibold text-gray-900">
                    <Calculator className="w-4 h-4" />
                    合计金额
                  </div>
                  <div className="text-2xl font-bold text-red-600">
                    <span className="text-sm mr-0.5">¥</span>
                    {application.fees.total.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* 底部间距 */}
          <div className="h-5"></div>
        </div>
      </div>
    );
  };

  return (
    <>
      <Layout
        title="装修申请列表"
        breadcrumbs={[
          { label: "装修管理", path: "/admin/decoration" },
          { label: "装修申请列表" },
        ]}
      >
        {/* 搜索表单 */}
        <SearchForm
          filters={filters}
          onFiltersChange={setFilters}
          onSearch={handleSearch}
          onReset={handleReset}
        />

        {/* 数据表格 */}
        <DataTable
          columns={columns}
          data={paginatedData}
          rowKey="id"
          onRowClick={handleViewDetail}
        />

        {/* 分页 */}
        <Pagination
          current={currentPage}
          pageSize={pageSize}
          total={filteredData.length}
          onChange={setCurrentPage}
          onPageSizeChange={setPageSize}
        />
      </Layout>

      {/* 详情抽屉 */}
      <Sheet open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
        <SheetContent side="right" className="!w-[500px] !max-w-[500px] p-0">
          {renderDetailContent()}
        </SheetContent>
      </Sheet>
    </>
  );
}
