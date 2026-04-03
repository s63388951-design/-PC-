export type ApplicationStatus =
  | "applying"
  | "processing"
  | "reviewing"
  | "pending_pay"
  | "completed"
  | "cancelled";

interface StatusTagProps {
  status: ApplicationStatus | string;
}

const statusMap: Record<string, { label: string; className: string }> = {
  applying: {
    label: "申请中",
    className: "bg-blue-50 text-blue-600 border-blue-200",
  },
  processing: {
    label: "管家处理",
    className: "bg-orange-50 text-orange-600 border-orange-200",
  },
  reviewing: {
    label: "审核中",
    className: "bg-purple-50 text-purple-600 border-purple-200",
  },
  pending_pay: {
    label: "待支付",
    className: "bg-red-50 text-red-600 border-red-200",
  },
  completed: {
    label: "已完成",
    className: "bg-green-50 text-green-600 border-green-200",
  },
  cancelled: {
    label: "已取消",
    className: "bg-gray-50 text-gray-600 border-gray-200",
  },
  // 兼容中文字符串状态
  申请中: {
    label: "申请中",
    className: "bg-blue-50 text-blue-600 border-blue-200",
  },
  管家处理: {
    label: "管家处理",
    className: "bg-orange-50 text-orange-600 border-orange-200",
  },
  审核中: {
    label: "审核中",
    className: "bg-purple-50 text-purple-600 border-purple-200",
  },
  待支付: {
    label: "待支付",
    className: "bg-red-50 text-red-600 border-red-200",
  },
  已完成: {
    label: "已完成",
    className: "bg-green-50 text-green-600 border-green-200",
  },
  已取消: {
    label: "已取消",
    className: "bg-gray-50 text-gray-600 border-gray-200",
  },
};

export function StatusTag({ status }: StatusTagProps) {
  const config = statusMap[status] || {
    label: status,
    className: "bg-gray-50 text-gray-600 border-gray-200",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium border ${config.className}`}
    >
      {config.label}
    </span>
  );
}
