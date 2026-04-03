import { Search, RotateCcw } from "lucide-react";

export interface SearchFilters {
  keyword: string;
  status: string;
  project: string;
  dateRange: {
    start: string;
    end: string;
  };
}

interface ProjectOption {
  id: string;
  name: string;
  regionCompany?: string;
}

const projectOptions: ProjectOption[] = [
  { id: "", name: "请选择" },
  { id: "p1", name: "东莞恒大帝景", regionCompany: "广东物业公司" },
  { id: "p2", name: "深圳恒大中心测试", regionCompany: "广东物业公司" },
  { id: "p3", name: "钦州恒大学府", regionCompany: "广西物业公司" },
  { id: "p4", name: "测试三期", regionCompany: "测试地区公司" },
  { id: "p5", name: "一期", regionCompany: "测试地区公司" },
  { id: "p6", name: "二期", regionCompany: "测试地区公司" },
  { id: "p7", name: "四期", regionCompany: "测试地区公司" },
  { id: "p8", name: "五期", regionCompany: "测试地区公司" },
  { id: "p9", name: "六期", regionCompany: "测试地区公司" },
];

interface SearchFormProps {
  filters: SearchFilters;
  onFiltersChange: (filters: SearchFilters) => void;
  onSearch: () => void;
  onReset: () => void;
}

const statusOptions = [
  { value: "", label: "全部状态" },
  { value: "applying", label: "申请中" },
  { value: "processing", label: "管家处理" },
  { value: "reviewing", label: "审核中" },
  { value: "pending_pay", label: "待支付" },
  { value: "completed", label: "已完成" },
  { value: "cancelled", label: "已取消" },
];

export function SearchForm({
  filters,
  onFiltersChange,
  onSearch,
  onReset,
}: SearchFormProps) {
  return (
    <div style={{ 
      backgroundColor: 'white', 
      padding: '16px', 
      borderRadius: '8px', 
      border: '1px solid #E5E7EB', 
      marginBottom: '16px',
      width: '100%'
    }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'flex-end' }}>
        {/* 适用项目筛选 */}
        <div style={{ width: '200px' }}>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#374151', marginBottom: '4px' }}>
            适用项目
          </label>
          <select
            value={filters.project}
            onChange={(e) =>
              onFiltersChange({ ...filters, project: e.target.value })
            }
            style={{ 
              width: '100%', 
              padding: '8px 12px', 
              border: '1px solid #D1D5DB', 
              borderRadius: '8px', 
              fontSize: '14px',
              outline: 'none'
            }}
          >
            {projectOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.name}
              </option>
            ))}
          </select>
        </div>

        {/* 关键词搜索 */}
        <div style={{ flex: '1 1 200px', minWidth: '200px' }}>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#374151', marginBottom: '4px' }}>
            合同签署人
          </label>
          <input
            type="text"
            placeholder="请输入"
            value={filters.keyword}
            onChange={(e) =>
              onFiltersChange({ ...filters, keyword: e.target.value })
            }
            style={{ 
              width: '100%', 
              padding: '8px 12px', 
              border: '1px solid #D1D5DB', 
              borderRadius: '8px', 
              fontSize: '14px',
              outline: 'none'
            }}
          />
        </div>

        {/* 状态筛选 */}
        <div style={{ width: '160px' }}>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#374151', marginBottom: '4px' }}>
            状态
          </label>
          <select
            value={filters.status}
            onChange={(e) =>
              onFiltersChange({ ...filters, status: e.target.value })
            }
            style={{ 
              width: '100%', 
              padding: '8px 12px', 
              border: '1px solid #D1D5DB', 
              borderRadius: '8px', 
              fontSize: '14px',
              outline: 'none'
            }}
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* 日期范围 */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#374151', marginBottom: '4px' }}>
              装修申请时间
            </label>
            <input
              type="date"
              value={filters.dateRange.start}
              onChange={(e) =>
                onFiltersChange({
                  ...filters,
                  dateRange: { ...filters.dateRange, start: e.target.value },
                })
              }
              style={{ 
                width: '140px', 
                padding: '8px 12px', 
                border: '1px solid #D1D5DB', 
                borderRadius: '8px', 
                fontSize: '14px',
                outline: 'none'
              }}
            />
          </div>
          <span style={{ color: '#9CA3AF', paddingTop: '28px' }}>~</span>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#374151', marginBottom: '4px', opacity: 0 }}>
              至
            </label>
            <input
              type="date"
              value={filters.dateRange.end}
              onChange={(e) =>
                onFiltersChange({
                  ...filters,
                  dateRange: { ...filters.dateRange, end: e.target.value },
                })
              }
              style={{ 
                width: '140px', 
                padding: '8px 12px', 
                border: '1px solid #D1D5DB', 
                borderRadius: '8px', 
                fontSize: '14px',
                outline: 'none'
              }}
            />
          </div>
        </div>

        {/* 操作按钮 */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={onSearch}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              padding: '8px 16px', 
              backgroundColor: '#1890FF', 
              color: 'white', 
              borderRadius: '4px', 
              fontSize: '14px',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            <Search style={{ width: '16px', height: '16px', marginRight: '6px' }} />
            查询
          </button>
          <button
            onClick={onReset}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              padding: '8px 16px', 
              border: '1px solid #D1D5DB', 
              color: '#374151', 
              borderRadius: '4px', 
              fontSize: '14px',
              backgroundColor: 'white',
              cursor: 'pointer'
            }}
          >
            <RotateCcw style={{ width: '16px', height: '16px', marginRight: '6px' }} />
            重置
          </button>
        </div>
      </div>
    </div>
  );
}
