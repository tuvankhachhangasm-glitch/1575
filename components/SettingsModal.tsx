
import React from 'react';
import { AppSettings } from '../types';
import { ASPECT_RATIOS, MODELS, RESOLUTIONS, LANGUAGES, FONT_STYLES } from '../constants';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onChange: (settings: AppSettings) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, settings, onChange }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-[#0c0c0c] border border-purple-900/40 rounded-[2.5rem] w-full max-w-2xl overflow-hidden shadow-[0_0_50px_rgba(168,85,247,0.15)] animate-in fade-in zoom-in duration-300">
        <div className="p-8 border-b border-purple-900/20 flex justify-between items-center bg-gradient-to-r from-purple-900/10 to-transparent">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Cấu hình Studio</h2>
            <p className="text-zinc-500 text-xs mt-1">Tinh chỉnh thông số đầu ra cho bộ sưu tập của bạn</p>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-500 hover:text-white transition-all hover:rotate-90">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="p-8 space-y-8 max-h-[75vh] overflow-y-auto scrollbar-hide">
          {/* Model Selection */}
          <div>
            <label className="block text-xs font-bold text-purple-400 uppercase tracking-widest mb-4">Lựa chọn Model AI</label>
            <div className="grid grid-cols-2 gap-4">
              {MODELS.map(m => (
                <button
                  key={m.value}
                  onClick={() => onChange({ ...settings, model: m.value })}
                  className={`relative p-5 rounded-2xl border-2 text-left transition-all duration-300 group ${
                    settings.model === m.value 
                    ? 'border-purple-600 bg-purple-600/10 shadow-[0_0_20px_rgba(168,85,247,0.2)]' 
                    : 'border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 hover:bg-zinc-900'
                  }`}
                >
                  <div className={`font-bold text-lg ${settings.model === m.value ? 'text-white' : 'text-zinc-400'}`}>{m.label}</div>
                  <div className="text-[10px] text-zinc-500 mt-1 leading-relaxed">{m.description}</div>
                  {settings.model === m.value && (
                    <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-purple-500 animate-pulse shadow-[0_0_8px_rgba(168,85,247,1)]" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Aspect Ratio Grid */}
            <div>
              <label className="block text-xs font-bold text-purple-400 uppercase tracking-widest mb-4">Tỉ lệ khung hình</label>
              <div className="grid grid-cols-3 gap-2">
                {ASPECT_RATIOS.map(ratio => (
                  <button
                    key={ratio}
                    onClick={() => onChange({ ...settings, aspectRatio: ratio })}
                    className={`py-3 rounded-xl border text-sm font-medium transition-all ${
                      settings.aspectRatio === ratio
                      ? 'bg-purple-600 border-purple-500 text-white shadow-lg'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-purple-900'
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>

            {/* Resolution selection */}
            <div>
              <label className="block text-xs font-bold text-purple-400 uppercase tracking-widest mb-4">Độ phân giải</label>
              <div className="flex bg-zinc-900 p-1.5 rounded-2xl border border-zinc-800">
                {RESOLUTIONS.map(res => (
                  <button
                    key={res}
                    onClick={() => onChange({ ...settings, resolution: res })}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
                      settings.resolution === res
                      ? 'bg-purple-600 text-white shadow-md'
                      : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    {res}
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-zinc-600 mt-3 italic">*4K chỉ khả dụng với Model Pro</p>
            </div>
          </div>

          {/* Text & Styling */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-purple-400 uppercase tracking-widest mb-2">Text Overlay</label>
              <input 
                type="text"
                value={settings.textOverlay}
                onChange={(e) => onChange({ ...settings, textOverlay: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-purple-600 outline-none"
                placeholder="VD: Spring 2025"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-purple-400 uppercase tracking-widest mb-2">Ngôn ngữ</label>
              <select 
                value={settings.language}
                onChange={(e) => onChange({ ...settings, language: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-600 appearance-none cursor-pointer"
              >
                {LANGUAGES.map(lang => <option key={lang} value={lang}>{lang}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-purple-400 uppercase tracking-widest mb-2">Kiểu chữ</label>
              <select 
                value={settings.fontStyle}
                onChange={(e) => onChange({ ...settings, fontStyle: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-600 appearance-none cursor-pointer"
              >
                {FONT_STYLES.map(font => <option key={font} value={font}>{font}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-purple-400 uppercase tracking-widest mb-2">Custom Style Prompt</label>
            <textarea 
              value={settings.customPrompt}
              onChange={(e) => onChange({ ...settings, customPrompt: e.target.value })}
              className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-[1.5rem] px-5 py-4 h-28 resize-none focus:ring-2 focus:ring-purple-600 outline-none text-sm leading-relaxed scrollbar-hide"
              placeholder="Mô tả phong cách, ánh sáng, chất liệu..."
            />
          </div>
        </div>

        <div className="p-8 bg-zinc-950/80 border-t border-purple-900/20">
          <button 
            onClick={onClose}
            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold py-4 rounded-2xl transition-all shadow-[0_10px_30px_rgba(168,85,247,0.3)] active:scale-95"
          >
            Lưu và Hoàn tất
          </button>
        </div>
      </div>
    </div>
  );
};
