import { useState } from "react";
import { useNavigate } from "react-router";
import { NavBar } from "../components/NavBar";
import { ChevronDown, X, Home, Check, AlertCircle } from "lucide-react";

// 用户房产列表 - 多种测试场景
const userHouses = [
  // 场景1: 业主 + 有申请中工单（无法新建）
  { id: 'house1', name: '【测试-申请中】三期01栋1单元4层0402', isOwner: true },
  // 场景2: 非业主（无法新建）
  { id: 'house2', name: '【测试-非业主】三期02栋2单元8层0801', isOwner: false },
  // 场景3: 业主 + 有待支付工单（无法新建）- 审核完成后自动流转至此
  { id: 'house3', name: '【测试-待支付】一期05栋1单元3层0302', isOwner: true },
  // 场景4: 业主 + 无进行中的工单（可以新建）
  { id: 'house4', name: '【测试-可新建】二期03栋2单元5层0501', isOwner: true },
  // 场景5: 业主 + 只有已取消和已完成（可以新建）
  { id: 'house5', name: '【测试-历史工单】四期08栋1单元2层0201', isOwner: true },
  // 场景6: 非业主 + 有进行中工单（无法新建，只能查看）
  { id: 'house6', name: '【测试-非业主有工单】五期12栋3单元7层0701', isOwner: false },
  // 场景7: 业主 + 已取消状态（可以新建）
  { id: 'house7', name: '【测试-已取消】六期15栋2单元6层0602', isOwner: true },
];

// 装修申请数据（添加 houseId 关联）
const applications = [
  // house1: 有申请中工单（进行中）
  { id: 1, houseId: 'house1', house: '【测试-申请中】三期01栋1单元4层0402', date: '25年07月10日 ~ 25年12月10日', applicant: '严建文（业主）', status: '申请中', price: null },
  { id: 2, houseId: 'house1', house: '【测试-申请中】三期01栋1单元4层0402', date: '25年06月01日 ~ 25年08月01日', applicant: '严建文（业主）', status: '管家处理', price: null },
  { id: 3, houseId: 'house1', house: '【测试-申请中】三期01栋1单元4层0402', date: '25年01月10日 ~ 25年03月10日', applicant: '严建文（业主）', status: '已取消', price: null },
  
  // house2: 非业主房屋，但有工单（审核中）
  { id: 4, houseId: 'house2', house: '【测试-非业主】三期02栋2单元8层0801', date: '25年07月15日 ~ 25年10月15日', applicant: '张三（非业主）', status: '审核中', price: null },
  
  // house3: 审核完成待支付（审核完成后自动流转至此状态）
  { id: 5, houseId: 'house3', house: '【测试-待支付】一期05栋1单元3层0302', date: '25年07月20日 ~ 25年12月20日', applicant: '严建文（业主）', status: '待支付', price: 3152.00, reviewComment: '审核已通过，请按时缴纳费用' },
  { id: 6, houseId: 'house3', house: '【测试-待支付】一期05栋1单元3层0302', date: '25年02月01日 ~ 25年04月01日', applicant: '严建文（业主）', status: '已完成', price: null },
  
  // house4: 无进行中的工单（可以新建）- 只有历史已完成工单
  { id: 7, houseId: 'house4', house: '【测试-可新建】二期03栋2单元5层0501', date: '24年06月01日 ~ 24年09月01日', applicant: '严建文（业主）', status: '已完成', price: null },
  
  // house5: 只有已取消和已完成（可以新建）
  { id: 8, houseId: 'house5', house: '【测试-历史工单】四期08栋1单元2层0201', date: '24年03月01日 ~ 24年05月01日', applicant: '严建文（业主）', status: '已取消', price: null },
  { id: 9, houseId: 'house5', house: '【测试-历史工单】四期08栋1单元2层0201', date: '24年08月01日 ~ 24年11月01日', applicant: '严建文（业主）', status: '已完成', price: null },
  
  // house6: 非业主 + 有进行中工单
  { id: 10, houseId: 'house6', house: '【测试-非业主有工单】五期12栋3单元7层0701', date: '25年08月01日 ~ 25年11月01日', applicant: '李四（非业主）', status: '申请中', price: null },
  
  // house7: 业主 + 已取消状态（可以新建）- 只有已取消工单
  { id: 11, houseId: 'house7', house: '【测试-已取消】六期15栋2单元6层0602', date: '25年05月01日 ~ 25年07月01日', applicant: '严建文（业主）', status: '已取消', price: null },
];

// 进行中状态定义（审核完成后自动流转为待支付，属于进行中）
const ACTIVE_STATUSES = ['申请中', '管家处理', '审核中', '待支付'];

// 获取房屋状态标签
function getHouseStatusLabel(houseId: string, isOwner: boolean): { text: string; color: string } | null {
  if (!isOwner) return { text: '非业主', color: 'bg-gray-100 text-gray-500' };
  
  const houseApps = applications.filter(app => app.houseId === houseId);
  if (houseApps.length === 0) return { text: '无工单', color: 'bg-green-50 text-green-600' };
  
  const activeApp = houseApps.find(app => ACTIVE_STATUSES.includes(app.status));
  if (activeApp) {
    switch (activeApp.status) {
      case '申请中':
        return { text: '申请中', color: 'bg-blue-50 text-blue-600' };
      case '管家处理':
        return { text: '管家处理', color: 'bg-orange-50 text-orange-600' };
      case '审核中':
        return { text: '审核中', color: 'bg-purple-50 text-purple-600' };
      case '待支付':
        return { text: '待支付', color: 'bg-red-50 text-red-600' };
      default:
        return { text: '进行中', color: 'bg-blue-50 text-blue-600' };
    }
  }
  
  return { text: '可新建', color: 'bg-green-50 text-green-600' };
}

// 房屋选择弹窗组件
function HouseSelectorModal({
  isOpen,
  onClose,
  houses,
  selectedHouse,
  onSelect,
}: {
  isOpen: boolean;
  onClose: () => void;
  houses: typeof userHouses;
  selectedHouse: typeof userHouses[0];
  onSelect: (house: typeof userHouses[0]) => void;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* 遮罩层 */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* 弹窗内容 */}
      <div className="relative bg-white rounded-t-lg sm:rounded-lg w-full max-w-md mx-4 overflow-hidden animate-slide-up">
        {/* 头部 */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
          <h3 className="text-[16px] font-medium text-[#333]">选择房屋</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* 房屋列表 */}
        <div className="max-h-[60vh] overflow-y-auto">
          {houses.map((house) => {
            const statusLabel = getHouseStatusLabel(house.id, house.isOwner);
            return (
              <div
                key={house.id}
                onClick={() => {
                  onSelect(house);
                  onClose();
                }}
                className={`flex items-center justify-between px-4 py-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
                  selectedHouse.id === house.id ? 'bg-gray-50' : ''
                }`}
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <Home className="w-5 h-5 text-gray-400 shrink-0" />
                  <div className="flex flex-col gap-1 flex-1 min-w-0">
                    <span className="text-[14px] text-[#333] truncate">{house.name}</span>
                    {statusLabel && (
                      <span className={`text-[10px] px-2 py-0.5 rounded w-fit ${statusLabel.color}`}>
                        {statusLabel.text}
                      </span>
                    )}
                  </div>
                </div>
                {selectedHouse.id === house.id && (
                  <Check className="w-5 h-5 text-green-500 shrink-0 ml-2" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// 非业主提示弹窗
function NotOwnerDialog({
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
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* 弹窗内容 */}
      <div className="relative bg-white rounded-lg shadow-lg z-10 mx-4 w-[280px] overflow-hidden">
        {/* 内容 */}
        <div className="px-4 py-6 text-center">
          <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-6 h-6 text-orange-500" />
          </div>
          <h3 className="text-[16px] font-medium text-[#333] mb-2">提示</h3>
          <p className="text-[14px] text-gray-600">
            oh，你不是该房屋的业主无法提交申请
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

export function ListPage() {
  const navigate = useNavigate();
  
  // 当前选中的房屋
  const [selectedHouse, setSelectedHouse] = useState(userHouses[0]);
  // 是否显示房屋选择弹窗
  const [showHouseSelector, setShowHouseSelector] = useState(false);
  // 是否显示非业主提示弹窗
  const [showNotOwnerDialog, setShowNotOwnerDialog] = useState(false);

  // 根据选中房屋过滤申请列表
  const filteredApplications = applications.filter(
    app => app.houseId === selectedHouse.id
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case '已取消':
        return 'text-[#999] border-[#E5E5E5]';
      case '待支付':
        return 'text-[#333] border-[#D1D1D6] font-medium';
      default:
        return 'text-[#666] border-[#E5E5E5]';
    }
  };

  // 处理创建装修申请
  const handleCreateApplication = () => {
    // 1. 校验业主身份
    if (!selectedHouse.isOwner) {
      setShowNotOwnerDialog(true);
      return;
    }

    // 2. 检查进行中工单
    const activeApplication = applications.find(
      app => app.houseId === selectedHouse.id && ACTIVE_STATUSES.includes(app.status)
    );

    if (activeApplication) {
      // 存在进行中工单，跳转详情
      navigate(`/detail?id=${activeApplication.id}`);
    } else {
      // 无进行中工单，跳转创建
      navigate(`/apply?houseId=${selectedHouse.id}`);
    }
  };

  // 处理查看申请详情
  const handleViewApplication = (app: typeof applications[0]) => {
    if (app.status === '待支付') {
      // 待支付状态（审核完成后自动流转至此），跳转审核完成页
      navigate(`/review-complete/${app.id}`);
    } else if (app.status === '已取消') {
      // 已取消状态，跳转取消详情页
      navigate(`/cancelled/${app.id}`);
    } else {
      // 其他状态，跳转详情页
      navigate(`/detail?id=${app.id}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F6F8] pb-20 text-[#333]">
      <NavBar title="装修申请" onBack={() => {}} />
      
      {/* Top Banner section - 房屋选择器 */}
      <div className="px-3.5 py-3">
        <div 
          className="bg-white rounded-md px-4 py-2.5 shadow-sm border border-gray-100 flex items-center justify-between cursor-pointer"
          onClick={() => setShowHouseSelector(true)}
        >
          <div className="flex items-center gap-2">
            <Home className="w-4 h-4 text-gray-500" />
            <span className="text-[14px] text-gray-800 tracking-wide">{selectedHouse.name}</span>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </div>
      </div>

      <div className="px-3.5 pb-4">
        {/* Banner Section */}
        <div className="bg-white rounded-lg px-5 py-6 mb-6 relative shadow-sm">
          <div className="flex flex-col gap-2">
            <h2 className="text-[18px] font-bold tracking-wider text-[#1A1A1A]">装修备案</h2>
            <p className="text-[14px] text-[#333] tracking-wide mt-1">在线备案，线下少跑腿</p>
          </div>
        </div>

        {/* List Section Title */}
        <div className="flex items-center gap-2 mb-4 px-1">
          <h2 className="text-[17px] font-bold text-[#1A1A1A] tracking-wider">我的申请</h2>
          <span className="text-[13px] text-gray-400">({filteredApplications.length})</span>
        </div>

        {/* Application Cards */}
        <div className="flex flex-col gap-3">
          {filteredApplications.length > 0 ? (
            filteredApplications.map((app) => (
              <div 
                key={app.id} 
                className="bg-white rounded-lg p-4 shadow-sm relative cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => handleViewApplication(app)}
              >
                <div className="flex justify-between items-center mb-3.5 border-b border-[#F5F5F5] pb-3">
                  <span className="font-bold text-[15px] text-[#1A1A1A] tracking-wide">装修申请</span>
                  <span className={`text-[11px] px-3 py-1 rounded-[2px] border ${getStatusColor(app.status)}`}>
                    {app.status}
                  </span>
                </div>
                
                <div className="space-y-2.5 text-[13px] text-gray-500">
                  <div className="flex">
                    <span className="w-20 shrink-0">装修房屋</span>
                    <span className="text-[#333] flex-1 break-words">{app.house}</span>
                  </div>
                  <div className="flex">
                    <span className="w-20 shrink-0">装修时间</span>
                    <span className="text-[#333] flex-1 break-words">{app.date}</span>
                  </div>
                  <div className="flex">
                    <span className="w-20 shrink-0">申请人</span>
                    <span className="text-[#333] flex-1 break-words">{app.applicant}</span>
                  </div>
                </div>

                {app.status === '待支付' && (
                  <div className="mt-4 pt-3 flex justify-between items-center">
                    <span className="text-[#E53E3E] font-medium text-[16px]">￥{app.price?.toFixed(2)}</span>
                    <button 
                      className="bg-[#4D4D4D] text-white px-5 py-1.5 text-[13px] rounded-sm font-medium hover:bg-[#333] transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/review-complete/${app.id}`);
                      }}
                    >
                      去支付
                    </button>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="bg-white rounded-lg p-8 shadow-sm text-center">
              <p className="text-[14px] text-gray-400">暂无装修申请记录</p>
            </div>
          )}
        </div>

        <div className="text-center mt-8 text-xs text-gray-400">
          我可是有底线的~
        </div>
      </div>

      {/* Floating Action Button for Demo to add new */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 max-w-md w-full px-4 flex justify-center z-10">
        <button 
          onClick={handleCreateApplication}
          className="bg-[#1A1A1A] text-white shadow-xl px-8 py-3.5 rounded-full font-medium tracking-wide flex items-center gap-2 hover:bg-black transition-transform active:scale-95"
        >
          <span>＋ 新建装修申请</span>
        </button>
      </div>

      {/* 房屋选择弹窗 */}
      <HouseSelectorModal
        isOpen={showHouseSelector}
        onClose={() => setShowHouseSelector(false)}
        houses={userHouses}
        selectedHouse={selectedHouse}
        onSelect={setSelectedHouse}
      />

      {/* 非业主提示弹窗 */}
      <NotOwnerDialog
        isOpen={showNotOwnerDialog}
        onClose={() => setShowNotOwnerDialog(false)}
      />
    </div>
  );
}
