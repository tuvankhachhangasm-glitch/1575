
import React from 'react';
import { GeneratedResult } from '../types';

interface ImageGridProps {
  results: GeneratedResult[];
}

export const ImageGrid: React.FC<ImageGridProps> = ({ results }) => {
  return (
    <div className="flex-1 p-8 bg-[#080808] overflow-y-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {results.map((result) => (
          <div 
            key={result.id} 
            className="flex flex-col gap-3 group"
          >
            <div className="aspect-[3/4] bg-zinc-900/50 rounded-2xl border border-purple-900/10 overflow-hidden relative group-hover:border-purple-500/50 transition-all duration-500 shadow-2xl">
              {result.status === 'loading' ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-zinc-950 overflow-hidden">
                  <div className="absolute inset-0 z-0">
                    <div className="w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent absolute animate-[scan_2s_ease-in-out_infinite]"></div>
                    <style>{`
                      @keyframes scan {
                        0% { top: 0%; opacity: 0; }
                        50% { opacity: 1; }
                        100% { top: 100%; opacity: 0; }
                      }
                    `}</style>
                  </div>
                  <div className="relative z-10 flex flex-col items-center gap-4">
                    <div className="w-16 h-16 border-4 border-purple-600/10 border-t-purple-600 rounded-full animate-spin" />
                    <div className="text-center">
                      <p className="text-purple-400 text-sm font-bold uppercase tracking-widest animate-pulse">Analysing Fabric</p>
                      <p className="text-zinc-600 text-[10px] mt-1 italic">Tạo bởi Gemini 3 Visual Studio</p>
                    </div>
                  </div>
                </div>
              ) : (result.status === 'success' || result.status === 'analyzing') ? (
                <>
                  <img 
                    src={result.url} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    alt="AI Generated Fashion" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                    <button className="bg-white/10 backdrop-blur-md text-white py-2 px-4 rounded-lg text-sm font-medium border border-white/20 hover:bg-white/20 transition-all w-full text-center">
                      Tải về Bản In 4K
                    </button>
                  </div>
                </>
              ) : result.status === 'error' ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-red-950/20">
                  <div className="w-16 h-16 rounded-full bg-red-900/20 flex items-center justify-center mb-4 border border-red-500/30">
                    <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <h4 className="text-red-400 font-bold mb-2">Lỗi Quyền (403)</h4>
                  <p className="text-zinc-400 text-xs px-4 mb-4">API Key của bạn không có quyền truy cập model này hoặc chưa bật Billing.</p>
                  <button 
                    onClick={() => window.aistudio.openSelectKey()}
                    className="text-[10px] bg-red-500/20 text-red-400 px-3 py-1.5 rounded-full border border-red-500/30 hover:bg-red-500/40 transition-all uppercase font-bold tracking-tighter"
                  >
                    Kết nối lại Key trả phí
                  </button>
                </div>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-zinc-950">
                  <div className="w-16 h-16 rounded-full bg-zinc-900 flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-zinc-600 text-sm">Vui lòng tải ảnh lên để bắt đầu thiết kế</p>
                </div>
              )}
            </div>

            {/* AI Fabric Analysis Section */}
            {(result.status === 'analyzing' || result.fabricDescription) && (
              <div className="bg-zinc-900/40 rounded-xl p-3 border border-purple-500/10 backdrop-blur-sm animate-in fade-in slide-in-from-top-2 duration-500">
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_5px_rgba(168,85,247,0.8)] animate-pulse" />
                  <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">Fabric Analysis</span>
                </div>
                
                {result.status === 'analyzing' ? (
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 border border-zinc-500 border-t-purple-500 rounded-full animate-spin" />
                    <span className="text-[11px] text-zinc-500 italic">Processing textures...</span>
                  </div>
                ) : (
                  <p className="text-[11px] text-zinc-300 leading-relaxed italic">
                    {result.fabricDescription}
                  </p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
