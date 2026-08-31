import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Image as ImageIcon, X, Spinner, Heart, Palette, Layout, Brain, CheckCircle, Warning, UploadSimple } from '@phosphor-icons/react';
import { analyzeChildArt, ChildArtAnalysisResult } from '@/services/childArtAnalysisService';

const ChildArtAnalyzer: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<ChildArtAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [childAge, setChildAge] = useState<string>('');
  const [childGender, setChildGender] = useState<string>('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image')) {
      setError('请上传有效的图片文件');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setImageUrl(result);
      setAnalysisResult(null);
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!imageUrl) {
      setError('请先上传儿童画作');
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const age = childAge ? parseInt(childAge) : undefined;
      const gender = childGender || undefined;
      
      // 添加超时保护（2分钟）
      const timeoutPromise = new Promise<never>((_, reject) => {
        setTimeout(() => reject(new Error('分析超时（2分钟），请检查网络连接或稍后重试')), 120000);
      });

      const analysisPromise = analyzeChildArt(imageUrl, age, gender);
      const result = await Promise.race([analysisPromise, timeoutPromise]);
      
      setAnalysisResult(result);
    } catch (err: any) {
      console.error('分析失败:', err);
      setError(err.message || '分析失败，请稍后重试');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setImageUrl(null);
    setAnalysisResult(null);
    setError(null);
    setChildAge('');
    setChildGender('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-400 via-blue-300 to-blue-200 relative overflow-hidden">
      {/* 云朵背景装饰 */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-16 bg-white/30 rounded-full blur-xl"></div>
        <div className="absolute top-40 right-20 w-40 h-20 bg-white/25 rounded-full blur-xl"></div>
        <div className="absolute bottom-40 left-20 w-36 h-18 bg-white/30 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-28 h-14 bg-white/25 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-24 bg-white/20 rounded-full blur-2xl"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 bg-white/80 backdrop-blur-sm border-b border-white/20">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="text-gray-700 hover:text-gray-900 transition-colors p-2 -ml-2"
            >
              <ArrowLeft weight="bold" className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-pink-500 rounded-full flex items-center justify-center">
                <Heart weight="fill" className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-800">
                儿童画作心理分析
              </h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-4xl mx-auto px-4 py-6 pb-20">
        <div className="space-y-6">
          
          {/* Upload Card */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">上传画作</h2>
            
            {/* Optional Info */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm text-gray-600 mb-2">儿童年龄（可选）</label>
                <input
                  type="number"
                  min="2"
                  max="18"
                  value={childAge}
                  onChange={(e) => setChildAge(e.target.value)}
                  placeholder="例如：5"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-600 mb-2">儿童性别（可选）</label>
                <select
                  value={childGender}
                  onChange={(e) => setChildGender(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                >
                  <option value="">不指定</option>
                  <option value="男">男</option>
                  <option value="女">女</option>
                </select>
              </div>
            </div>

            {/* File Upload */}
            {!imageUrl ? (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-blue-300 rounded-2xl p-12 text-center cursor-pointer bg-blue-50/50 hover:bg-blue-50 transition-all"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <UploadSimple weight="bold" className="w-8 h-8 text-blue-500" />
                </div>
                <p className="text-sm font-medium text-gray-700 mb-1">
                  点击上传或拖拽图片
                </p>
                <p className="text-xs text-gray-500">
                  支持 JPG、PNG 格式
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
            ) : (
              <div className="relative rounded-xl overflow-hidden bg-gray-100">
                <img
                  src={imageUrl}
                  alt="儿童画作"
                  className="w-full h-auto"
                />
                <button
                  onClick={handleReset}
                  className="absolute top-3 right-3 bg-white/90 hover:bg-white text-gray-700 p-2 rounded-full shadow-md transition-all"
                >
                  <X weight="bold" className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Analyze Button */}
            {imageUrl && (
              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="w-full mt-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed px-6 py-3.5 rounded-xl text-sm font-semibold transition-all shadow-lg flex items-center justify-center gap-2"
              >
                {isAnalyzing ? (
                  <>
                    <Spinner className="w-5 h-5 animate-spin" />
                    分析中...
                  </>
                ) : (
                  <>
                    <Brain weight="bold" className="w-5 h-5" />
                    开始分析
                  </>
                )}
              </button>
            )}
          </div>

          {/* Error Display */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
              <div className="flex items-start gap-3">
                <Warning weight="fill" className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-red-800 mb-1">分析失败</p>
                  <p className="text-xs text-red-600 whitespace-pre-line">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Analysis Results */}
          {analysisResult && (
            <div className="space-y-4">
              {/* Overall Summary Card */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle weight="fill" className="w-6 h-6 text-green-500" />
                  <h2 className="text-lg font-bold text-gray-800">总体评价</h2>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                  {analysisResult.overall}
                </p>
              </div>

              {/* Description Card */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-lg font-bold text-gray-800 mb-4">画作描述</h2>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {analysisResult.description}
                </p>
              </div>

              {/* Elements Card */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-lg font-bold text-gray-800 mb-4">识别元素</h2>
                <div className="flex flex-wrap gap-2">
                  {analysisResult.elements.map((element, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 bg-blue-50 border border-blue-200 text-xs text-blue-700 rounded-lg font-medium"
                    >
                      {element}
                    </span>
                  ))}
                </div>
              </div>

              {/* Colors Card */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Palette weight="fill" className="w-6 h-6 text-pink-500" />
                  <h2 className="text-lg font-bold text-gray-800">颜色分析</h2>
                </div>
                <div className="mb-3">
                  <p className="text-xs font-medium text-gray-600 mb-2 uppercase tracking-wide">主要颜色</p>
                  <div className="flex flex-wrap gap-2">
                    {analysisResult.colors.dominant.map((color, index) => (
                      <span
                        key={index}
                        className="px-3 py-1.5 bg-pink-50 border border-pink-200 text-xs text-pink-700 rounded-lg font-medium"
                      >
                        {color}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {analysisResult.colors.emotional}
                </p>
              </div>

              {/* Composition Card */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Layout weight="fill" className="w-6 h-6 text-purple-500" />
                  <h2 className="text-lg font-bold text-gray-800">构图分析</h2>
                </div>
                <div className="space-y-3 text-sm text-gray-700">
                  <div>
                    <p className="text-xs font-medium text-gray-600 mb-1 uppercase tracking-wide">布局</p>
                    <p>{analysisResult.composition.layout}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-600 mb-1 uppercase tracking-wide">大小</p>
                    <p>{analysisResult.composition.size}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-600 mb-1 uppercase tracking-wide">位置</p>
                    <p>{analysisResult.composition.position}</p>
                  </div>
                </div>
              </div>

              {/* Psychological Analysis Card */}
              <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl shadow-lg p-6 border border-pink-100">
                <div className="flex items-center gap-2 mb-4">
                  <Heart weight="fill" className="w-6 h-6 text-pink-500" />
                  <h2 className="text-lg font-bold text-gray-800">心理分析</h2>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-medium text-gray-600 mb-2 uppercase tracking-wide">表达的情感</p>
                    <div className="flex flex-wrap gap-2">
                      {analysisResult.psychological.emotions.map((emotion, index) => (
                        <span
                          key={index}
                          className="px-3 py-1.5 bg-pink-100 border border-pink-300 text-xs text-pink-700 rounded-lg font-medium"
                        >
                          {emotion}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-gray-600 mb-2 uppercase tracking-wide">性格特征</p>
                    <div className="flex flex-wrap gap-2">
                      {analysisResult.psychological.traits.map((trait, index) => (
                        <span
                          key={index}
                          className="px-3 py-1.5 bg-blue-100 border border-blue-300 text-xs text-blue-700 rounded-lg font-medium"
                        >
                          {trait}
                        </span>
                      ))}
                    </div>
                  </div>

                  {analysisResult.psychological.strengths.length > 0 && (
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-2 uppercase tracking-wide">优势与长处</p>
                      <ul className="list-disc list-inside space-y-1 text-sm text-gray-700 ml-2">
                        {analysisResult.psychological.strengths.map((strength, index) => (
                          <li key={index}>{strength}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {analysisResult.psychological.concerns.length > 0 && (
                    <div>
                      <p className="text-xs font-medium text-yellow-700 mb-2 uppercase tracking-wide">需要关注</p>
                      <ul className="list-disc list-inside space-y-1 text-sm text-yellow-800 ml-2">
                        {analysisResult.psychological.concerns.map((concern, index) => (
                          <li key={index}>{concern}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div>
                    <p className="text-xs font-medium text-gray-600 mb-2 uppercase tracking-wide">建议</p>
                    <ul className="list-disc list-inside space-y-1 text-sm text-gray-700 ml-2">
                      {analysisResult.psychological.suggestions.map((suggestion, index) => (
                        <li key={index}>{suggestion}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Age Appropriate Card */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-lg font-bold text-gray-800 mb-4">年龄特征评估</h2>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {analysisResult.ageAppropriate}
                </p>
              </div>

              {/* Disclaimer Card */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
                <p className="text-xs text-yellow-800 leading-relaxed">
                  <strong className="font-semibold">免责声明：</strong>本工具仅提供参考性分析，不能替代专业心理咨询。如有严重心理问题，请咨询专业心理医生。
                </p>
              </div>
            </div>
          )}

          {/* Empty State */}
          {!imageUrl && !analysisResult && (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain weight="duotone" className="w-10 h-10 text-blue-500" />
              </div>
              <p className="text-sm text-gray-600">
                上传画作后，分析结果将显示在这里
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ChildArtAnalyzer;
