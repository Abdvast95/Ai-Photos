
import React from 'react';
import { Tool } from '../types';
import { MagicWandIcon, PaintBrushIcon, SparkleIcon, TShirtIcon } from './icons';

interface ControlPanelProps {
  activeTool: Tool;
  setActiveTool: (tool: Tool) => void;
  prompt: string;
  setPrompt: (prompt: string) => void;
  onApplyEdit: () => void;
  isLoading: boolean;
}

const tools = [
  { id: Tool.BEAUTIFY, name: 'تجميل الوجه', icon: <SparkleIcon className="w-6 h-6" />, placeholder: 'مثال: اجعل البشرة أكثر نعومة وأزل الشوائب...' },
  { id: Tool.CLOTHES, name: 'تغيير الملابس', icon: <TShirtIcon className="w-6 h-6" />, placeholder: 'مثال: غير القميص إلى سترة جلدية سوداء' },
  { id: Tool.BACKGROUND, name: 'تغيير الخلفية', icon: <PaintBrushIcon className="w-6 h-6" />, placeholder: 'مثال: اجعل الخلفية شاطئًا استوائيًا عند الغروب' },
  { id: Tool.REMOVE, name: 'إزالة عنصر', icon: <MagicWandIcon className="w-6 h-6" />, placeholder: 'مثال: أزل الشخص الذي يرتدي قبعة حمراء' },
];

export const ControlPanel: React.FC<ControlPanelProps> = ({
  activeTool,
  setActiveTool,
  prompt,
  setPrompt,
  onApplyEdit,
  isLoading,
}) => {
  const currentTool = tools.find(t => t.id === activeTool);

  return (
    <div className="w-full lg:w-96 bg-gray-900 p-6 rounded-lg flex flex-col gap-6">
      <div>
        <h3 className="text-xl font-bold mb-4">أدوات التحرير</h3>
        <div className="grid grid-cols-2 gap-3">
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => setActiveTool(tool.id)}
              className={`flex flex-col items-center justify-center p-4 rounded-lg transition-all duration-200 text-center ${
                activeTool === tool.id
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              {tool.icon}
              <span className="mt-2 text-sm font-semibold">{tool.name}</span>
            </button>
          ))}
        </div>
      </div>
      
      <div>
        <label htmlFor="prompt" className="block text-lg font-bold mb-2">{currentTool?.name}</label>
        <textarea
          id="prompt"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={currentTool?.placeholder}
          rows={4}
          className="w-full p-3 bg-gray-700 border-2 border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors text-white placeholder-gray-400"
          disabled={isLoading}
        />
      </div>

      <button
        onClick={onApplyEdit}
        disabled={isLoading || !prompt}
        className="w-full mt-auto py-3 px-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-lg shadow-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 disabled:scale-100"
      >
        {isLoading ? 'جاري المعالجة...' : 'تطبيق التعديل'}
      </button>
    </div>
  );
};
