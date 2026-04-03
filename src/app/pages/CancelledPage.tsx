import { useNavigate } from "react-router";
import { NavBar } from "../components/NavBar";

export function CancelledPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F7F8FA] flex flex-col text-[#333]">
      <NavBar title="领取许可证" />

      <div className="flex-1 flex flex-col items-center justify-center px-8">
        {/* 空状态插图 */}
        <div className="mb-8 relative">
          {/* 气球 */}
          <div className="w-24 h-24 rounded-full bg-gray-200 mx-auto mb-2" />
          {/* 气球线 */}
          <div className="w-px h-12 bg-gray-300 mx-auto" />
          {/* 人物 */}
          <div className="flex justify-center mt-[-4px]">
            <div className="relative">
              {/* 头 */}
              <div className="w-6 h-6 rounded-full bg-gray-300 mx-auto" />
              {/* 身体 */}
              <div className="w-8 h-10 bg-gray-800 rounded-t-lg mx-auto mt-[-2px]" />
              {/* 腿 */}
              <div className="flex justify-center gap-1 mt-[-2px]">
                <div className="w-3 h-4 bg-gray-800 rounded-b" />
                <div className="w-3 h-4 bg-gray-800 rounded-b" />
              </div>
              {/* Zzz 睡觉符号 */}
              <div className="absolute -top-2 -right-4 text-gray-400 text-xs">z</div>
              <div className="absolute -top-4 -right-6 text-gray-400 text-[10px]">z</div>
            </div>
          </div>
          {/* 地面线 */}
          <div className="w-32 h-px bg-gray-300 mx-auto mt-1" />
          {/* 小鸟 */}
          <div className="absolute top-4 -left-6 text-gray-400 text-xs">&lt;</div>
          <div className="absolute top-2 -right-4 text-gray-400 text-xs">&gt;</div>
          <div className="absolute top-6 -right-8 text-gray-400 text-[10px]">&gt;</div>
        </div>

        {/* 提示文字 */}
        <p className="text-[16px] text-[#333] mb-8">装修申请已取消</p>

        {/* 返回查看按钮 */}
        <button
          onClick={() => navigate("/")}
          className="px-8 py-2.5 bg-white border border-gray-200 rounded-sm text-[14px] text-[#333] hover:bg-gray-50 transition-colors"
        >
          返回查看
        </button>
      </div>
    </div>
  );
}
