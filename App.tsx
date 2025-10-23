
import React, { useState, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { Editor } from './components/Editor';
import { editImage } from './services/geminiService';
import { Tool } from './types';
import { Spinner } from './components/Spinner';

interface ImageState {
  file: File;
  dataUrl: string;
}

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<ImageState | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [activeTool, setActiveTool] = useState<Tool>(Tool.BEAUTIFY);
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      setOriginalImage({ file, dataUrl: reader.result as string });
      setEditedImage(null);
      setError(null);
      setPrompt('');
    };
    reader.onerror = () => {
      setError('حدث خطأ أثناء قراءة الصورة.');
    };
    reader.readAsDataURL(file);
  };
  
  const handleApplyEdit = useCallback(async () => {
    if (!originalImage) return;

    setIsLoading(true);
    setError(null);

    try {
      const { dataUrl } = originalImage;
      const base64Data = dataUrl.split(',')[1];
      const mimeType = originalImage.file.type;
      
      const newImageBase64 = await editImage(base64Data, mimeType, prompt, activeTool);
      setEditedImage(`data:${mimeType};base64,${newImageBase64}`);
    } catch (err) {
      console.error(err);
      setError('عذراً، لم نتمكن من معالجة طلبك. حاول مرة أخرى.');
    } finally {
      setIsLoading(false);
    }
  }, [originalImage, prompt, activeTool]);


  const handleReset = () => {
    setOriginalImage(null);
    setEditedImage(null);
    setError(null);
  };
  
  const handleBackToOriginal = () => {
    setEditedImage(null);
    setError(null);
    setPrompt('');
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      {isLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex flex-col items-center justify-center z-50">
          <Spinner />
          <p className="text-xl mt-4 font-bold animate-pulse">يعمل الذكاء الاصطناعي بسحره...</p>
        </div>
      )}
      <header className="w-full max-w-7xl text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          محرر الصور بالذكاء الاصطناعي
        </h1>
        <p className="text-gray-400 mt-2 text-lg">
          حوّل صورك بسهولة فائقة
        </p>
      </header>

      <main className="w-full flex-grow flex items-center justify-center">
        {!originalImage ? (
          <ImageUploader onImageUpload={handleImageUpload} />
        ) : (
          <Editor
            originalImage={originalImage.dataUrl}
            editedImage={editedImage}
            activeTool={activeTool}
            setActiveTool={setActiveTool}
            prompt={prompt}
            setPrompt={setPrompt}
            onApplyEdit={handleApplyEdit}
            onReset={handleReset}
            onBackToOriginal={handleBackToOriginal}
            isLoading={isLoading}
          />
        )}
      </main>
      
      {error && (
        <div className="fixed bottom-5 right-5 bg-red-600 text-white py-2 px-4 rounded-lg shadow-lg animate-pulse">
            {error}
        </div>
      )}
    </div>
  );
};

export default App;
