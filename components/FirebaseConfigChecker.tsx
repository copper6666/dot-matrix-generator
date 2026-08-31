import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Warning } from '@phosphor-icons/react';

interface ConfigStatus {
  key: string;
  name: string;
  value: string | undefined;
  isValid: boolean;
}

const FirebaseConfigChecker: React.FC = () => {
  const [configs, setConfigs] = useState<ConfigStatus[]>([]);
  const [allValid, setAllValid] = useState(false);

  useEffect(() => {
    const checkConfigs = () => {
      const requiredConfigs: ConfigStatus[] = [
        {
          key: 'VITE_FIREBASE_API_KEY',
          name: 'API Key',
          value: import.meta.env.VITE_FIREBASE_API_KEY,
          isValid: false
        },
        {
          key: 'VITE_FIREBASE_AUTH_DOMAIN',
          name: 'Auth Domain',
          value: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
          isValid: false
        },
        {
          key: 'VITE_FIREBASE_PROJECT_ID',
          name: 'Project ID',
          value: import.meta.env.VITE_FIREBASE_PROJECT_ID,
          isValid: false
        },
        {
          key: 'VITE_FIREBASE_STORAGE_BUCKET',
          name: 'Storage Bucket',
          value: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
          isValid: false
        },
        {
          key: 'VITE_FIREBASE_MESSAGING_SENDER_ID',
          name: 'Messaging Sender ID',
          value: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
          isValid: false
        },
        {
          key: 'VITE_FIREBASE_APP_ID',
          name: 'App ID',
          value: import.meta.env.VITE_FIREBASE_APP_ID,
          isValid: false
        }
      ];

      const validated = requiredConfigs.map(config => ({
        ...config,
        isValid: !!config.value && config.value.trim().length > 0 && !config.value.includes('your-')
      }));

      setConfigs(validated);
      setAllValid(validated.every(c => c.isValid));
    };

    checkConfigs();
  }, []);

  if (allValid) {
    return null; // 配置正确时不显示
  }

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 p-4">
      <div className="relative w-full max-w-2xl bg-black border border-white/10 p-8 flex flex-col gap-6">
        <div className="text-center">
          <h1 className="text-3xl font-[800] text-white tracking-wide mb-2">
            DOT<span className="text-white/50">MATRIX</span>
          </h1>
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/50 mb-6">
            Firebase 配置检查
          </p>
        </div>

        <div className="space-y-3">
          {configs.map((config) => (
            <div
              key={config.key}
              className="flex items-center gap-3 p-3 bg-black border border-white/10"
            >
              {config.isValid ? (
                <CheckCircle weight="fill" className="w-5 h-5 text-green-400 flex-shrink-0" />
              ) : (
                <XCircle weight="fill" className="w-5 h-5 text-red-400 flex-shrink-0" />
              )}
              <div className="flex-1">
                <div className="text-xs font-mono text-white/70">{config.name}</div>
                <div className="text-[10px] font-mono text-white/50 mt-1">
                  {config.key}
                </div>
                {!config.isValid && (
                  <div className="text-[10px] text-red-400 mt-1">
                    {config.value ? '配置值无效' : '未配置'}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {!allValid && (
          <div className="bg-yellow-900/20 border border-yellow-500/50 text-yellow-400 px-4 py-3 text-xs font-mono space-y-2">
            <div className="font-bold mb-2 flex items-center gap-2">
              <Warning weight="fill" className="w-4 h-4" />
              配置步骤
            </div>
            <div className="space-y-1 text-[10px] leading-relaxed">
              <div>1. 访问 <a href="https://console.firebase.google.com/" target="_blank" rel="noopener noreferrer" className="underline text-yellow-300 hover:text-yellow-200">Firebase Console</a> 创建项目</div>
              <div>2. 添加 Web 应用并复制配置信息</div>
              <div>3. 将配置信息填入 <code className="bg-black/30 px-1">.env.local</code> 文件</div>
              <div>4. 启用 Authentication（Email/Password 登录方式）</div>
              <div>5. 重启开发服务器</div>
              <div className="mt-2 pt-2 border-t border-yellow-500/30">
                详细说明请查看 <code className="bg-black/30 px-1">setup-firebase.md</code>
              </div>
            </div>
          </div>
        )}

        <div className="text-center">
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-white text-black text-xs uppercase tracking-widest font-bold hover:bg-gray-200 transition-colors"
          >
            刷新检查
          </button>
        </div>
      </div>
    </div>
  );
};

export default FirebaseConfigChecker;
