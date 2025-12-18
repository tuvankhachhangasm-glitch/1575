
import React from 'react';
import { ImageFile } from '../types';

interface SidebarProps {
  models: ImageFile[];
  products: ImageFile[];
  isVisionStruct: boolean;
  isFaceMasked: boolean;
  onUploadModels: (files: FileList) => void;
  onUploadProducts: (files: FileList) => void;
  onToggleVision: () => void;
  onToggleMask: () => void;
  onGenerate: (count: number) => void;
  onClear: () => void;
  isLoading: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  models,
  products,
  isVisionStruct,
  isFaceMasked,
  onUploadModels,
  onUploadProducts,
  onToggleVision,
  onToggleMask,
  onGenerate,
  onClear,
  isLoading
}) => {
  const isReady = models.length > 0 && products.length > 0;

  return (
    <aside className="w-80 h-[calc(100vh-64px)] overflow-y-auto bg-black border-r border-purple-900/30 p-6 flex flex-col gap-8 scrollbar-hide">
      
      {/* Models Upload */}
      <section>
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-[10px] font-bold text-purple-400 uppercase tracking-[0.2em]">Ảnh Mẫu</h3>
          <span className="text-[10px] text-zinc-500">{models.length} / 5</span>
        </div>
        <div className="grid grid-cols-3 gap-2 mb-3">
          {models.map(img => (
            <div key={img.id} className="aspect-square rounded-xl overflow-hidden bg-zinc-950 border border-zinc-800 group relative">
              <img src={img.url} className="w-full h-full object-cover" alt="Model" />
            </div>
          ))}
          {models.length < 5 && (
            <label className="aspect-square rounded-xl border-2 border-dashed border-zinc-800 hover:border-purple-600 hover:bg-purple-900/10 flex items-center justify-center cursor-pointer transition-all">
              <input type="file" multiple className="hidden" onChange={(e) => e.target.files && onUploadModels(e.target.files)} accept="image/*" />
              <svg className="w-6 h-6 text-zinc-600 group-hover:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </label>
          )}
        </div>
      </section>

      {/* Products Upload */}
      <section>
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-[10px] font-bold text-purple-400 uppercase tracking-[0.2em]">Sản Phẩm</h3>
          <span className="text-[10px] text-zinc-500">{products.length} / 1</span>
        </div>
        <div className="grid grid-cols-3 gap-2 mb-3">
          {products.map(img => (
            <div key={img.id} className="aspect-square rounded-xl overflow-hidden bg-zinc-950 border border-zinc-800">
              <img src={img.url} className="w-full h-full object-cover" alt="Product" />
            </div>
          ))}
          {products.length === 0 && (
            <label className="aspect-square rounded-xl border-2 border-dashed border-zinc-800 hover:border-purple-600 hover:bg-purple-900/10 flex items-center justify-center cursor-pointer transition-all">
              <input type="file" className="hidden" onChange={(e) => e.target.files && onUploadProducts(e.target.files)} accept="image/*" />
              <svg className="w-6 h-6 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </label>
          )}
        </div>
      </section>

      {/* Advanced Toggles */}
      <section className="space-y-4 py-6 border-y border-zinc-900">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-sm text-zinc-300 font-medium">VisionStruct AI</span>
            <span className="text-[10px] text-zinc-600">Phân tích pose người mẫu</span>
          </div>
          <button 
            onClick={onToggleVision}
            className={`w-11 h-6 rounded-full transition-all relative ${isVisionStruct ? 'bg-purple-600' : 'bg-zinc-800'}`}
          >
            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all shadow-md ${isVisionStruct ? 'left-6' : 'left-1'}`} />
          </button>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-sm text-zinc-300 font-medium">Ẩn danh model</span>
            <span className="text-[10px] text-zinc-600">Che mờ vùng mặt</span>
          </div>
          <button 
            onClick={onToggleMask}
            className={`w-11 h-6 rounded-full transition-all relative ${isFaceMasked ? 'bg-purple-600' : 'bg-zinc-800'}`}
          >
            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all shadow-md ${isFaceMasked ? 'left-6' : 'left-1'}`} />
          </button>
        </div>
      </section>

      {/* Actions */}
      <div className="mt-auto space-y-3 pb-4">
        <div className="grid grid-cols-1 gap-3">
          {[1, 2, 4].map(count => (
            <button 
              key={count}
              onClick={() => onGenerate(count)}
              disabled={isLoading || !isReady}
              className={`group relative overflow-hidden py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg ${
                isLoading || !isReady
                ? 'bg-zinc-900 text-zinc-600 cursor-not-allowed border border-zinc-800'
                : 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] active:scale-[0.98]'
              }`}
            >
              {isLoading ? (
                 <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span className="relative z-10 flex items-center gap-2">
                    <svg className="w-5 h-5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Tạo {count} ảnh
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] pointer-events-none" />
                </>
              )}
            </button>
          ))}
        </div>
        
        <button 
          onClick={onClear}
          className="w-full py-3 rounded-2xl border border-zinc-800 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900 transition-all font-medium text-sm"
        >
          Làm mới Studio
        </button>
      </div>

      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </aside>
  );
};
