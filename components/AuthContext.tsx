import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from 'firebase/auth';
import { onAuthStateChange, getCurrentUser, handleRedirectResult } from '../services/authService';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  isAuthenticated: false,
});

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth必须在AuthProvider内使用');
  }
  return context;
}

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    // 初始化：处理重定向登录结果（如果有）
    const initializeAuth = async () => {
      try {
        // 检查是否有重定向登录结果
        await handleRedirectResult();
        // 注意：即使有结果，也不需要手动设置 user
        // Firebase 的 onAuthStateChanged 会自动处理
      } catch (error) {
        console.error('初始化认证失败:', error);
      }
      
      // 设置初始加载状态
      if (mounted) {
        const currentUser = getCurrentUser();
        setUser(currentUser);
        setLoading(false);
        console.log('🔐 AuthContext初始化完成:', { 
          hasUser: !!currentUser, 
          userEmail: currentUser?.email 
        });
      }
    };

    initializeAuth();

    // 监听认证状态变化（这是最可靠的方式）
    // Firebase 会在用户登录/登出时自动触发这个回调
    const unsubscribe = onAuthStateChange((user) => {
      console.log('🔥 认证状态变化:', user ? `已登录: ${user.email}` : '未登录');
      if (mounted) {
        setUser(user);
        setLoading(false);
      }
    });

    // 监听存储事件，实现跨窗口/标签页的认证状态同步
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'firebase:authUser' && mounted) {
        const currentUser = getCurrentUser();
        if (currentUser !== user) {
          setUser(currentUser);
        }
      }
    };

    // 监听窗口焦点，当窗口重新获得焦点时检查认证状态
    const handleFocus = () => {
      if (mounted) {
        const currentUser = getCurrentUser();
        if (currentUser !== user) {
          setUser(currentUser);
        }
      }
    };
    
    // 定期同步状态（每2秒），作为 onAuthStateChanged 的补充
    // 主要用于处理跨窗口/标签页的状态同步
    const checkInterval = setInterval(() => {
      if (mounted) {
        const currentUser = getCurrentUser();
        // 只有当状态不一致时才更新（避免不必要的重新渲染）
        if (currentUser !== user) {
          setUser(currentUser);
          setLoading(false);
        }
      }
    }, 2000); // 降低检查频率，主要依赖 onAuthStateChanged

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('focus', handleFocus);

    return () => {
      mounted = false;
      unsubscribe();
      clearInterval(checkInterval);
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('focus', handleFocus);
    };
  }, []); // 空依赖数组，避免循环

  const value = React.useMemo(() => ({
    user,
    loading,
    isAuthenticated: !!user,
  }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
