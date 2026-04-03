import { useRef, useState, useEffect } from 'react';
import { NavBar } from '../components/NavBar';
import { useNavigate, useParams } from 'react-router';

// 协议内容定义
const agreementsData = {
  commitment: {
    title: '装修承诺书',
    content: [
      '本人承诺在装修过程中遵守以下规定：',
      '1. 遵守物业管理公司的各项管理规定，配合物业管理人员的监督检查。',
      '2. 严格按照审批通过的图纸进行施工，不违章搭建，不破坏承重墙及房屋外观。',
      '3. 施工期间确保消防安全，配备必要的灭火器材，严禁违规动火。',
      '4. 建筑垃圾按规定地点堆放并及时清运，不乱倒乱弃。',
      '5. 遵守规定的施工时间，不产生扰民噪音。',
      '6. 装修人员遵守小区管理规定，不随意出入非装修区域。',
      '7. 装修过程中造成公共设施损坏的，承担修复或赔偿责任。',
    ],
  },
  management: {
    title: '房屋装饰装修管理协议',
    content: [
      '(一)甲方权利与义务',
      '1. 甲方已详细阅读并保证遵守乙方相关装修制度的各项条款及内容，包括但不限于本协议。',
      '2. 甲方应按照本协议的相关约定缴纳相关费用，拒不履行的需承担违约责任。',
      '3. 在装修期间，甲方向乙方提出必要的协助要求，乙方应在力所能及的范围内予以帮助。',
      '4. 为保障物业的安全合法使用，确定以下所述内容为本小区业主在装修活动中的禁止行为：',
      '   (1) 以任何形式改动房屋建筑主体和承重结构。',
      '   (2) 擅自改动、暗藏燃气管道设施。',
      '   (3) 砸、凿、拆、更改外墙、承重墙、天花、地面、楼板、任意毗邻部位。',
      '   (4) 扩大外墙、承重墙上原有的门窗尺寸，拆除连接阳台的墙体、门窗。',
      '   (5) 刨凿、重击顶板、外墙内侧及排烟管道，不经穿管直接埋设电线或改线。',
      '   (6) 将没有防水要求的房间或者阳台改为卫生间、厨房间。',
      '   (7) 超负荷增加楼面静荷载，包括在室内砌墙、超负荷吊顶、安装大型灯具、铺设大理石地板等。',
      '   (8) 在公共通道堆放垃圾。',
      '   (9) 在房产登记以外的公共部位安装太阳能热水器、天线等任何性质的设备设施。',
    ],
  },
};

export function SignAgreementPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);

  // 判断是否是一次性签署所有协议
  const isSignAll = id === 'all';

  // 获取当前显示的协议列表
  const agreementsToShow = isSignAll 
    ? Object.entries(agreementsData)
    : id && agreementsData[id as keyof typeof agreementsData] 
      ? [[id, agreementsData[id as keyof typeof agreementsData]]]
      : [];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
      }
    }
  }, []);

  const getCoordinates = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    
    if ('touches' in e) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
      };
    }
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    
    const { x, y } = getCoordinates(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;

    const { x, y } = getCoordinates(e);
    ctx.lineTo(x, y);
    ctx.stroke();
    setHasSignature(true);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
  };

  const handleSubmit = () => {
    if (!hasSignature) return;
    
    if (isSignAll) {
      // 一次性签署所有协议，返回特殊标记
      navigate('/sign', { state: { signedAll: true } });
    } else {
      // 单独签署单个协议
      navigate('/sign', { state: { signedId: id } });
    }
  };

  const handleBack = () => {
    navigate('/sign');
  };

  return (
    <div className="min-h-screen bg-[#F5F6F8] flex flex-col text-[#333]">
      <NavBar title={isSignAll ? '签署协议' : (agreementsToShow[0]?.[1] as { title: string })?.title || '签署协议'} />
      
      <div className="flex-1 flex flex-col p-4 overflow-hidden">
        {/* 协议内容区域 */}
        <div className="bg-white rounded-lg p-4 mb-4 shadow-sm flex-1 overflow-y-auto">
          <div className="space-y-6">
            {agreementsToShow.map(([agreementId, agreement]) => (
              <div key={agreementId} className="border-b border-gray-100 last:border-0 pb-4 last:pb-0">
                <h2 className="text-[16px] font-bold text-[#1A1A1A] mb-3 text-center">
                  {(agreement as { title: string }).title}
                </h2>
                <div className="text-[13px] text-gray-600 space-y-2 leading-relaxed">
                  {(agreement as { content: string[] }).content.map((paragraph: string, index: number) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 签名区域 */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden h-[200px] flex flex-col">
          <div className="px-4 py-2 border-b border-[#F5F5F5] bg-[#FAFAFA] flex justify-between items-center">
            <span className="text-[13px] text-gray-500">请在下方签名，签署即表示同意以上所有协议</span>
            <button 
              onClick={clearCanvas}
              className="text-[12px] text-[#666] px-2 py-1 rounded border border-[#E5E5E5] hover:bg-gray-50"
            >
              清空
            </button>
          </div>
          
          <div className="flex-1 relative bg-[repeating-linear-gradient(to_bottom,transparent,transparent_39px,#f0f0f0_39px,#f0f0f0_40px)]">
            {!hasSignature && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="text-gray-300 text-[24px] font-bold opacity-30 tracking-widest -rotate-12">
                  手写签名
                </span>
              </div>
            )}
            <canvas
              ref={canvasRef}
              className="w-full h-full touch-none cursor-crosshair"
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseOut={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
            />
          </div>
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="bg-white border-t border-gray-100 flex items-center justify-between px-4 py-3 pb-6 shadow-[0_-2px_10px_rgba(0,0,0,0.02)]">
        <button 
          onClick={handleBack}
          className="px-6 py-3 rounded-[3px] text-[15px] font-medium text-[#666] bg-[#F5F5F5] hover:bg-gray-200 transition-colors"
        >
          返回
        </button>
        <button 
          onClick={handleSubmit}
          disabled={!hasSignature}
          className={`flex-1 ml-3 py-3 rounded-[3px] text-[15px] font-medium tracking-wide transition-colors ${
            hasSignature 
              ? 'bg-[#333] text-white hover:bg-black' 
              : 'bg-[#E5E5E5] text-[#999] cursor-not-allowed'
          }`}
        >
          确认签署
        </button>
      </div>
    </div>
  );
}
