import React, { ReactNode, useState, useRef, useMemo } from 'react';
import { HelpCircle, ChevronRight, Camera, Image as ImageIcon, X } from 'lucide-react';

interface FormSectionProps {
  title: string;
  extra?: ReactNode;
  children: ReactNode;
  icon?: ReactNode;
  subtitle?: ReactNode;
}

export function FormSection({ title, extra, children, icon, subtitle }: FormSectionProps) {
  return (
    <div className="bg-white mb-2 pb-2 shadow-sm">
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-[#F5F5F5]">
        <div className="flex items-center gap-2">
          <div className="w-[3px] h-[14px] bg-[#1A1A1A] rounded-sm" />
          <span className="font-bold text-[15px] text-[#1A1A1A]">{title}</span>
          {icon}
        </div>
        {extra && <div className="text-[13px] text-[#0066CC] flex items-center gap-1">{extra}</div>}
      </div>
      {subtitle && <div className="px-4 pt-3 pb-1 text-[12px] text-gray-500 leading-relaxed">{subtitle}</div>}
      <div className="px-4">{children}</div>
    </div>
  );
}

interface FormRowProps {
  label: string;
  required?: boolean;
  help?: boolean;
  value?: string;
  children?: ReactNode;
  onClick?: () => void;
  arrow?: boolean;
  placeholder?: string;
  onChange?: (value: string) => void;
  type?: 'text' | 'tel' | 'number';
  validate?: (value: string) => string | null;
}

export function FormRow({ label, required, help, value, children, onClick, arrow, placeholder, onChange, type = 'text', validate }: FormRowProps) {
  const isInput = onChange !== undefined;
  const [error, setError] = useState<string | null>(null);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onChange?.(newValue);
    
    if (validate) {
      const errorMsg = validate(newValue);
      setError(errorMsg);
    }
  };
  
  return (
    <div 
      className={`flex items-center min-h-[50px] border-b border-[#F5F5F5] last:border-0 ${onClick && !isInput ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      <div className="w-[125px] flex items-center gap-1 shrink-0">
        {required && <span className="text-[#E53E3E] text-lg leading-none h-[14px] flex items-center mt-1">*</span>}
        <span className="text-[14px] text-gray-600 whitespace-nowrap">{label}</span>
        {help && <HelpCircle className="w-3.5 h-3.5 text-gray-400" />}
      </div>
      <div className="flex-1 flex flex-col items-end justify-center min-w-0">
        {isInput ? (
          <input
            type={type}
            value={value || ''}
            onChange={handleChange}
            placeholder={placeholder}
            className={`w-full text-right bg-transparent outline-none placeholder:text-gray-400 ${error ? 'text-[#E53E3E]' : ''}`}
          />
        ) : (
          children || <span className={!value ? 'text-gray-400' : ''}>{value || '请选择'}</span>
        )}
        {error && <span className="text-[11px] text-[#E53E3E] mt-0.5">{error}</span>}
      </div>
      {arrow && <ChevronRight className="w-4 h-4 text-gray-400 ml-1 shrink-0" />}
    </div>
  );
}

// 手机号码验证函数
export function validatePhoneNumber(phone: string): string | null {
  if (!phone) return null;
  const phoneRegex = /^1[3-9]\d{9}$/;
  if (!phoneRegex.test(phone)) {
    return '请输入正确的手机号码';
  }
  return null;
}

export function Switch({ checked, onChange }: { checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <div 
      className={`w-[42px] h-[22px] rounded-full relative transition-colors cursor-pointer ${checked ? 'bg-[#333]' : 'bg-[#D1D1D6]'}`}
      onClick={() => onChange(!checked)}
    >
      <div className={`absolute top-[2px] w-[18px] h-[18px] bg-white rounded-full shadow-sm transition-all duration-200 ${checked ? 'left-[22px]' : 'left-[2px]'}`} />
    </div>
  );
}

export function RadioGroup({ options, value, onChange }: { options: string[], value: string, onChange: (val: string) => void }) {
  return (
    <div className="flex gap-5 justify-end">
      {options.map(opt => (
        <div key={opt} className="flex items-center gap-2 cursor-pointer" onClick={() => onChange(opt)}>
          <div className={`w-[18px] h-[18px] rounded-full border-[1.5px] flex items-center justify-center ${value === opt ? 'border-[#333]' : 'border-gray-400'}`}>
            {value === opt && <div className="w-[10px] h-[10px] rounded-full bg-[#333]" />}
          </div>
          <span className="text-[14px] text-[#333]">{opt}</span>
        </div>
      ))}
    </div>
  );
}

interface UploadBoxProps {
  label?: string;
  onImageSelect?: (file: File) => void;
  onRemove?: () => void;
  imageUrl?: string | null;
}

export function UploadBox({ label, onImageSelect, onRemove, imageUrl }: UploadBoxProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(imageUrl || null);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      onImageSelect?.(file);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onRemove?.();
  };

  return (
    <div 
      className="w-[84px] h-[84px] bg-[#F7F8FA] border border-[#E8E8E8] flex flex-col items-center justify-center relative gap-1.5 cursor-pointer rounded-sm overflow-hidden"
      onClick={handleClick}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
      
      {previewUrl ? (
        <>
          <img 
            src={previewUrl} 
            alt={label || '上传图片'} 
            className="w-full h-full object-cover"
          />
          <div 
            className="absolute -top-[5px] -right-[5px] w-5 h-5 bg-[#A6A6A6] text-white flex items-center justify-center rounded-full z-10 shadow-sm"
            onClick={handleRemove}
          >
            <X className="w-3 h-3" />
          </div>
        </>
      ) : (
        <>
          <Camera className="w-6 h-6 text-[#DCDCDC] stroke-[1.5px]" />
          {label && <span className="text-[11px] text-[#999] text-center px-1">{label}</span>}
        </>
      )}
    </div>
  );
}

// 文本域组件
interface TextAreaProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  maxLength?: number;
}

export function TextArea({ value, onChange, placeholder, maxLength = 200 }: TextAreaProps) {
  return (
    <div className="relative">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        className="w-full h-[100px] p-3 bg-[#F9F9F9] rounded text-[13px] text-[#333] resize-none outline-none placeholder:text-gray-400"
      />
      <span className="absolute bottom-2 right-2 text-[11px] text-gray-400">
        {value.length}/{maxLength}
      </span>
    </div>
  );
}

// 多图上传组件
interface MultiImageUploadProps {
  images: (File | null)[];
  onChange: (images: (File | null)[]) => void;
  maxCount?: number;
}

export function MultiImageUpload({ images, onChange, maxCount = 20 }: MultiImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrls, setPreviewUrls] = useState<(string | null)[]>([]);

  // 当 images 变化时更新预览 URL
  useMemo(() => {
    const urls = images.map(img => img ? URL.createObjectURL(img) : null);
    setPreviewUrls(urls);
    return () => {
      urls.forEach(url => url && URL.revokeObjectURL(url));
    };
  }, [images]);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const currentCount = images.filter(img => img !== null).length;
    const availableSlots = maxCount - currentCount;
    const filesToAdd = files.slice(0, availableSlots);

    const newImages = [...images];
    let addIndex = 0;
    
    for (let i = 0; i < newImages.length && addIndex < filesToAdd.length; i++) {
      if (newImages[i] === null) {
        newImages[i] = filesToAdd[addIndex];
        addIndex++;
      }
    }
    
    // 如果还有剩余位置，继续添加
    while (addIndex < filesToAdd.length) {
      newImages.push(filesToAdd[addIndex]);
      addIndex++;
    }

    onChange(newImages);
    
    // 重置 input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemove = (index: number) => {
    const newImages = [...images];
    if (previewUrls[index]) {
      URL.revokeObjectURL(previewUrls[index]!);
    }
    newImages[index] = null;
    onChange(newImages);
  };

  const validImages = images.filter((img, idx) => img !== null || previewUrls[idx]);
  const canAddMore = validImages.length < maxCount;

  return (
    <div>
      {/* 上传区域 */}
      <div className="flex flex-wrap gap-3">
        {/* 已上传的图片 */}
        {images.map((image, index) => (
          image && (
            <div 
              key={index}
              className="w-[84px] h-[84px] rounded-sm overflow-hidden relative border border-[#E8E8E8]"
            >
              <img 
                src={previewUrls[index] || ''} 
                alt={`图片${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div 
                className="absolute top-1 right-1 w-5 h-5 bg-[#A6A6A6] text-white flex items-center justify-center rounded-full cursor-pointer shadow-sm"
                onClick={() => handleRemove(index)}
              >
                <X className="w-3 h-3" />
              </div>
            </div>
          )
        ))}

        {/* 添加按钮 */}
        {canAddMore && (
          <div 
            className="w-[84px] h-[84px] bg-[#F7F8FA] border border-[#E8E8E8] flex flex-col items-center justify-center gap-1.5 cursor-pointer rounded-sm"
            onClick={handleClick}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleFileChange}
            />
            <Camera className="w-6 h-6 text-[#DCDCDC] stroke-[1.5px]" />
            <span className="text-[11px] text-[#999]">
              {validImages.length}/{maxCount}
            </span>
          </div>
        )}
      </div>

      {/* 提示文字 */}
      <p className="text-[11px] text-gray-400 mt-2">
        点击添加图片，最多可上传 20 张
      </p>
    </div>
  );
}
