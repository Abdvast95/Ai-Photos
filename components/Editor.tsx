
import React from 'react';
import { ControlPanel } from './ControlPanel';
import { Tool } from '../types';
import { ArrowCounterClockwiseIcon, DownloadIcon, XIcon } from './icons';

interface EditorProps {
  originalImage: string;
  editedImage: string | null;
  activeTool: Tool;
  setActiveTool: (tool: Tool) => void;
  prompt: string;
  setPrompt: (prompt: string) => void;
  onApplyEdit: () => void;
  onReset: () => void;
  onBackToOriginal: () => void;
  isLoading: boolean;
}

export const Editor: React.FC<EditorProps> = ({
  originalImage,
  editedImage,
  activeTool,
  setActiveTool,
  prompt,
  setPrompt,
  onApplyEdit,
  onReset,
  onBackToOriginal,
  isLoading,
}) => {
  const imageToDisplay = editedImage || originalImage;
  
  const handleDownload = () => {
    if (!editedImage) return;
    const link = document.createElement('a');
    link.href = editedImage;
    link.download = `edited-image-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-8 bg-gray-800/50 p-4 sm:p-6 rounded-2xl shadow-2xl">
      <div className="flex-1 flex flex-col items-center justify-center bg-black/30 rounded-lg p-4 relative">
        <div className="absolute top-3 end-3 flex gap-2 z-10">
           {editedImage && (
            <button onClick={onBackToOriginal} className="p-2 bg-gray-700/80 rounded-full hover:bg-gray-600 transition-colors" title="العودة للصورة الأصلية">
              <ArrowCounterClockwiseIcon className="w-6 h-6"/>
            </button>
           )}
           <button onClick={onReset} className="p-2 bg-red-600/80 rounded-full hover:bg-red-500 transition-colors" title="بدء من جديد">
             <XIcon className="w-6 h-6"/>
           </button>
        </div>
        <img
          src={imageToDisplay}
          alt="User upload"
          className="max-w-full max-h-[70vh] object-contain rounded-md"
        />
        {editedImage && (
           <button 
             onClick={handleDownload}
             className="absolute bottom-4 right-4 flex items-center gap-2 px-4 py-2 bg-green-600 text-white font-bold rounded-lg shadow-lg hover:bg-green-700 transition-transform duration-200 hover:scale-105"
           >
              <DownloadIcon className="w-5 h-5" />
              <span>تحميل</span>
           </button>
        )}
      </div>

      <ControlPanel
        activeTool={activeTool}
        setActiveTool={setActiveTool}
        prompt={prompt}
        setPrompt={setPrompt}
        onApplyEdit={onApplyEdit}
        isLoading={isLoading}
      />
    </div>
  );
};
