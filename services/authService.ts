import { 
  getRedirectResult,
  signInWithEmailLink as firebaseSignInWithEmailLink,
  sendSignInLinkToEmail,
  isSignInWithEmailLink,
  signOut as firebaseSignOut,
  User,
  onAuthStateChanged
} from 'firebase/auth';
import { auth } from './firebaseConfig';

// 检查auth是否已初始化
const checkAuth = () => {
  if (!auth) {
    throw new Error('Firebase未正确配置，请检查环境变量设置');
  }
  return auth;
};

// 处理重定向登录结果（页面加载时调用）
// 保留此函数以兼容可能的邮箱链接重定向
export const handleRedirectResult = async (): Promise<User | null> => {
  try {
    const authInstance = checkAuth();
    const result = await getRedirectResult(authInstance);
    
    if (result && result.user) {
      console.log('✅ 登录成功:', result.user.email);
      // Firebase 的 onAuthStateChanged 会自动触发，不需要手动更新状态
      return result.user;
    }
    
    return null;
  } catch (error) {
    // 忽略重定向结果错误，因为可能没有重定向登录
    return null;
  }
};

// 发送邮箱验证码链接
export const sendEmailVerificationLink = async (email: string): Promise<void> => {
  try {
    const authInstance = checkAuth();
    const actionCodeSettings = {
      url: window.location.origin,
      handleCodeInApp: true,
    };
    
    await sendSignInLinkToEmail(authInstance, email, actionCodeSettings);
    
    // 保存邮箱到本地存储
    window.localStorage.setItem('emailForSignIn', email);
  } catch (error) {
    console.error('发送验证码失败:', error);
    throw error;
  }
};

// 验证邮箱链接并登录
export const signInWithEmailLink = async (email: string, emailLink: string): Promise<User> => {
  try {
    const authInstance = checkAuth();
    if (isSignInWithEmailLink(authInstance, emailLink)) {
      const result = await firebaseSignInWithEmailLink(authInstance, email, emailLink);
      // 清除保存的邮箱
      window.localStorage.removeItem('emailForSignIn');
      
      // 触发存储事件，通知其他窗口/标签页
      window.localStorage.setItem('firebase:authUser', JSON.stringify({
        uid: result.user.uid,
        email: result.user.email,
        timestamp: Date.now()
      }));
      window.dispatchEvent(new StorageEvent('storage', {
        key: 'firebase:authUser',
        newValue: JSON.stringify({
          uid: result.user.uid,
          email: result.user.email,
          timestamp: Date.now()
        })
      }));
      
      return result.user;
    } else {
      throw new Error('无效的邮箱验证链接');
    }
  } catch (error) {
    console.error('邮箱登录失败:', error);
    throw error;
  }
};

// 检查是否是邮箱验证链接
export const isEmailLink = (): boolean => {
  if (!auth) return false;
  return isSignInWithEmailLink(auth, window.location.href);
};

// 获取保存的邮箱
export const getEmailForSignIn = (): string | null => {
  return window.localStorage.getItem('emailForSignIn');
};

// 登出
export const signOut = async (): Promise<void> => {
  try {
    const authInstance = checkAuth();
    await firebaseSignOut(authInstance);
    
    // 清除存储事件，通知其他窗口/标签页
    window.localStorage.removeItem('firebase:authUser');
    window.dispatchEvent(new StorageEvent('storage', {
      key: 'firebase:authUser',
      newValue: null
    }));
  } catch (error) {
    console.error('登出失败:', error);
    throw error;
  }
};

// 监听认证状态变化
export const onAuthStateChange = (callback: (user: User | null) => void) => {
  if (!auth) {
    // 如果auth未初始化，直接调用callback(null)
    callback(null);
    return () => {}; // 返回一个空的取消函数
  }
  return onAuthStateChanged(auth, callback);
};

// 获取当前用户
export const getCurrentUser = (): User | null => {
  return auth?.currentUser || null;
};
