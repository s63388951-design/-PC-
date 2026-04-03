import { ChevronLeft, MoreHorizontal, CircleDot } from "lucide-react";
import { useNavigate } from "react-router";

interface NavBarProps {
  title: string;
  onBack?: () => void;
  showRightIcons?: boolean;
}

export function NavBar({ title, onBack, showRightIcons = true }: NavBarProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) onBack();
    else navigate(-1);
  };

  return (
    <div className="sticky top-0 z-50 bg-white h-11 flex items-center justify-between px-4 border-b border-gray-100">
      <button onClick={handleBack} className="p-1 -ml-1 flex items-center">
        <ChevronLeft className="w-5 h-5 text-gray-800 stroke-[2.5px]" />
      </button>
      <div className="text-[17px] font-medium text-gray-900 absolute left-1/2 -translate-x-1/2">
        {title}
      </div>
      {showRightIcons ? (
        <div className="flex items-center gap-2 border border-gray-200 rounded-full px-2 py-1 h-7 bg-white bg-opacity-50">
          <MoreHorizontal className="w-4 h-4 text-gray-800 stroke-[2px]" />
          <div className="w-[1px] h-3 bg-gray-200 mx-0.5" />
          <CircleDot className="w-4 h-4 text-gray-800 stroke-[2.5px]" />
        </div>
      ) : (
        <div className="w-16" /> /* Placeholder to keep title centered */
      )}
    </div>
  );
}
