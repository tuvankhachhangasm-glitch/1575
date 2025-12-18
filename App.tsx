
import React, { useState } from 'react';
import { FashionState, ImageFile, ChatMessage, GeneratedResult } from './types';
import { DEFAULT_SETTINGS } from './constants';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { ImageGrid } from './components/ImageGrid';
import { SettingsModal } from './components/SettingsModal';
import { StylistChat } from './components/StylistChat';
import { generateFashionImage, chatWithStylist, analyzeFabric } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<FashionState>({
    models: [],
    products: [],
    results: Array(6).fill(null).map((_, i) => ({ id: `${i}`, url: '', status: 'idle' })),
    settings: DEFAULT_SETTINGS,
    messages: [],
    isVisionStruct: true,
    isFaceMasked: false,
    isLoading: false,
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isChatLoading, setIsChatLoading] = useState(false);

  const handleFileUpload = async (files: FileList, type: 'models' | 'products') => {
    const newFiles: ImageFile[] = [];
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const url = URL.createObjectURL(file);
      
      const base64 = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });

      newFiles.push({
        id: Math.random().toString(36).substr(2, 9),
        url,
        file,
        base64,
      });
    }

    setState(prev => ({
      ...prev,
      [type]: type === 'products' ? newFiles.slice(0, 1) : [...prev.models, ...newFiles].slice(0, 5),
    }));
  };

  const handleGenerate = async (count: number) => {
    if (state.models.length === 0 || state.products.length === 0) return;

    // Mandatory check for API key
    const hasKey = await window.aistudio.hasSelectedApiKey();
    if (!hasKey) {
      alert("Please select your API Key using the button in the header before generating images.");
      await window.aistudio.openSelectKey();
      return;
    }

    // Create target results array based on count
    const targetResults: GeneratedResult[] = Array(count).fill(null).map((_, i) => ({ 
      id: `gen-${Date.now()}-${i}`, 
      url: '', 
      status: 'loading' 
    }));

    setState(prev => ({
      ...prev,
      isLoading: true,
      results: targetResults
    }));

    try {
      const generationPromises = targetResults.map(async (res, index) => {
        const modelImg = state.models[index % state.models.length];
        const productImg = state.products[0];

        try {
          // Enhancing prompt with Text Overlay and styling from settings
          const customPrompt = `${state.settings.customPrompt} ${state.settings.textOverlay ? `Include text overlay: "${state.settings.textOverlay}" in ${state.settings.fontStyle} style.` : ''}`;
          const modifiedSettings = { ...state.settings, customPrompt };

          // 1. Generate Fashion Image
          const resultUrl = await generateFashionImage(
            modelImg.base64,
            productImg.base64,
            modifiedSettings,
            state.isVisionStruct,
            state.isFaceMasked
          );
          
          setState(prev => ({
            ...prev,
            results: prev.results.map(r => 
              r.id === res.id ? { ...r, url: resultUrl, status: 'analyzing' } : r
            )
          }));

          // 2. Analyze Fabric Details
          const analysis = await analyzeFabric(resultUrl);

          setState(prev => ({
            ...prev,
            results: prev.results.map(r => 
              r.id === res.id ? { ...r, status: 'success', fabricDescription: analysis } : r
            )
          }));

        } catch (err: any) {
          console.error(`Generation error for item ${index}:`, err);
          setState(prev => ({
            ...prev,
            results: prev.results.map(r => 
              r.id === res.id ? { ...r, status: 'error' } : r
            )
          }));
          
          if (err.message?.includes("PERMISSION_DENIED")) {
            await window.aistudio.openSelectKey();
          }
        }
      });

      await Promise.all(generationPromises);
    } catch (error) {
      console.error("Batch generation failed:", error);
    } finally {
      setState(prev => ({ ...prev, isLoading: false }));
    }
  };

  const handleSendMessage = async (text: string) => {
    const newUserMsg: ChatMessage = { role: 'user', text };
    setState(prev => ({ ...prev, messages: [...prev.messages, newUserMsg] }));
    setIsChatLoading(true);

    try {
      const response = await chatWithStylist([...state.messages, newUserMsg]);
      const stylistMsg: ChatMessage = { role: 'model', text: response };
      setState(prev => ({ ...prev, messages: [...prev.messages, stylistMsg] }));
    } catch (error) {
      console.error("Chat failed:", error);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleClear = () => {
    setState(prev => ({
      ...prev,
      models: [],
      products: [],
      results: Array(6).fill(null).map((_, i) => ({ id: `${i}`, url: '', status: 'idle' })),
      isLoading: false
    }));
  };

  return (
    <div className="h-screen flex flex-col bg-black text-white selection:bg-purple-500/30">
      <Header onOpenSettings={() => setIsSettingsOpen(true)} />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          models={state.models}
          products={state.products}
          isVisionStruct={state.isVisionStruct}
          isFaceMasked={state.isFaceMasked}
          isLoading={state.isLoading}
          onUploadModels={(files) => handleFileUpload(files, 'models')}
          onUploadProducts={(files) => handleFileUpload(files, 'products')}
          onToggleVision={() => setState(p => ({ ...p, isVisionStruct: !p.isVisionStruct }))}
          onToggleMask={() => setState(p => ({ ...p, isFaceMasked: !p.isFaceMasked }))}
          onGenerate={handleGenerate}
          onClear={handleClear}
        />
        
        <ImageGrid results={state.results} />
      </div>

      <SettingsModal 
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={state.settings}
        onChange={(settings) => setState(p => ({ ...p, settings }))}
      />

      <StylistChat 
        messages={state.messages}
        isLoading={isChatLoading}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
};

export default App;
