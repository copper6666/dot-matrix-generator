import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { sendEmailVerificationLink, signInWithEmailLink, isEmailLink, getEmailForSignIn } from '../services/authService';
import { useAuth } from './AuthContext';
import { X, CheckCircle } from '@phosphor-icons/react';

interface LoginProps {
  onClose?: () => void;
}

const Login: React.FC<LoginProps> = ({ onClose }) => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [step, setStep] = useState<'login' | 'verify'>('login');

  // 如果已登录，跳转到首页
  useEffect(() => {
    if (isAuthenticated) {
      if (onClose) {
        onClose();
      } else {
        navigate('/');
      }
    }
  }, [isAuthenticated, navigate, onClose]);

  const handleEmailVerification = useCallback(async (emailToVerify: string) => {
    setIsLoading(true);
    setError(null);
    try {
      await signInWithEmailLink(emailToVerify, window.location.href);
      setSuccess('登录成功！');
      // 清除URL中的验证参数
      window.history.replaceState({}, document.title, window.location.pathname);
      // Firebase 的 onAuthStateChanged 会自动更新状态，不需要手动刷新
    } catch (err: any) {
      setError(err.message || '邮箱验证失败，请重试');
      setStep('login');
    } finally {
      setIsLoading(false);
    }
  }, [onClose]);

  useEffect(() => {
    // 检查是否是邮箱验证链接回调
    if (isEmailLink()) {
      const savedEmail = getEmailForSignIn();
      if (savedEmail) {
        setEmail(savedEmail);
        setStep('verify');
        handleEmailVerification(savedEmail);
      }
    }
  }, [handleEmailVerification]);


  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('请输入有效的邮箱地址');
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      await sendEmailVerificationLink(email);
      setSuccess('验证码已发送到您的邮箱，请查收邮件并点击链接完成登录');
      setStep('verify');
    } catch (err: any) {
      setError(err.message || '发送验证码失败，请重试');
    } finally {
      setIsLoading(false);
    }
  };

  const buttonClass = "w-full flex items-center justify-center gap-3 bg-black border border-white/20 text-white px-6 py-4 text-xs uppercase tracking-widest font-medium transition-all hover:bg-white hover:text-black disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-black disabled:hover:text-white rounded-none";
  const inputClass = "w-full bg-black border border-white/10 text-white px-4 py-3 text-sm font-mono focus:outline-none focus:border-white focus:bg-white/5 transition-colors rounded-none";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4">
      <div className="relative w-full max-w-md bg-black border border-white/10 p-8 flex flex-col gap-6">
        {/* 关闭按钮 */}
        {onClose && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-white/50 hover:text-white transition-colors"
          >
            <X weight="bold" className="w-5 h-5" />
          </button>
        )}

        {/* 标题 */}
        <div className="text-center">
          <h1 className="text-3xl font-[800] text-white tracking-wide mb-2">
            DOT<span className="text-white/50">MATRIX</span>
          </h1>
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">
            登录以继续使用
          </p>
        </div>

        {/* Firebase配置提示 */}
        {error && error.includes('Firebase未正确配置') && (
          <div className="bg-yellow-900/20 border border-yellow-500/50 text-yellow-400 px-4 py-3 text-xs font-mono space-y-2">
            <div className="font-bold mb-2">⚠️ Firebase 配置缺失</div>
            <div className="space-y-1 text-[10px]">
              <div>请按照以下步骤配置：</div>
              <div>1. 访问 <a href="https://console.firebase.google.com/" target="_blank" rel="noopener noreferrer" className="underline text-yellow-300">Firebase Console</a> 创建项目</div>
              <div>2. 在项目设置中获取 Web 应用配置</div>
              <div>3. 将配置信息填入 <code className="bg-black/30 px-1">.env.local</code> 文件</div>
              <div>4. 详细说明请查看 <code className="bg-black/30 px-1">FIREBASE_SETUP.md</code></div>
            </div>
          </div>
        )}


        {/* 域名未授权提示 */}
        {(error && (error.includes('unauthorized') || error.includes('domain') || error.includes('域名'))) && (
          <div className="bg-orange-900/20 border border-orange-500/50 text-orange-400 px-4 py-3 text-xs font-mono space-y-2">
            <div className="font-bold mb-2">⚠️ 域名未授权</div>
            <div className="space-y-1 text-[10px] leading-relaxed">
              <div>需要在 Firebase Console 中添加授权域名：</div>
              <div>1. 访问 <a href="https://console.firebase.google.com/" target="_blank" rel="noopener noreferrer" className="underline text-orange-300">Firebase Console</a></div>
              <div>2. 进入 Authentication → Settings → Authorized domains</div>
              <div>3. 点击 "Add domain" 添加当前域名</div>
              <div className="mt-2 pt-2 border-t border-orange-500/30">
                详细说明请查看 <code className="bg-black/30 px-1">ADD_AUTHORIZED_DOMAIN.md</code>
              </div>
            </div>
          </div>
        )}

        {/* 错误提示 */}
        {error && (
          <div className="bg-red-900/20 border border-red-500/50 text-red-400 px-4 py-3 text-xs font-mono">
            {error}
          </div>
        )}

        {/* 成功提示 */}
        {success && (
          <div className="bg-green-900/20 border border-green-500/50 text-green-400 px-4 py-3 text-xs font-mono flex items-center gap-2">
            <CheckCircle weight="fill" className="w-4 h-4" />
            {success}
          </div>
        )}

        {step === 'login' ? (
          <>
            {/* 邮箱登录表单 */}
            <form onSubmit={handleEmailSubmit} className="flex flex-col gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                disabled={isLoading}
                className={inputClass}
                required
              />
              <button
                type="submit"
                disabled={isLoading}
                className={buttonClass}
              >
                {isLoading ? '发送中...' : '发送验证码到邮箱'}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center space-y-4">
            <div className="text-white/70 text-sm">
              验证码已发送到 <span className="font-mono text-white">{email}</span>
            </div>
            <p className="text-[10px] text-white/50 leading-relaxed">
              请查收邮件并点击邮件中的链接完成登录。
              <br />
              如果您在同一设备上打开邮件链接，将自动完成登录。
            </p>
            <button
              onClick={() => {
                setStep('login');
                setEmail('');
                setError(null);
                setSuccess(null);
              }}
              className="text-[10px] uppercase text-white/50 hover:text-white transition-colors tracking-widest"
            >
              返回重新输入邮箱
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
