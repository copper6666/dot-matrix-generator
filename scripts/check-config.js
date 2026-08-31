// 快速检查配置文件的脚本
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const envPath = path.join(__dirname, '.env.local');

if (!fs.existsSync(envPath)) {
  console.log('❌ .env.local 文件不存在！');
  process.exit(1);
}

const content = fs.readFileSync(envPath, 'utf-8');
const lines = content.split('\n');

const requiredVars = [
  'VITE_FIREBASE_API_KEY',
  'VITE_FIREBASE_AUTH_DOMAIN',
  'VITE_FIREBASE_PROJECT_ID',
  'VITE_FIREBASE_STORAGE_BUCKET',
  'VITE_FIREBASE_MESSAGING_SENDER_ID',
  'VITE_FIREBASE_APP_ID'
];

console.log('\n📋 配置检查结果：\n');

let allValid = true;

requiredVars.forEach(varName => {
  const line = lines.find(l => l.trim().startsWith(varName + '='));
  if (!line) {
    console.log(`❌ ${varName}: 未找到`);
    allValid = false;
  } else {
    const value = line.split('=')[1]?.trim() || '';
    if (!value || value === '') {
      console.log(`❌ ${varName}: 值为空`);
      allValid = false;
    } else if (value.includes('your-') || value.includes('PLACEHOLDER')) {
      console.log(`⚠️  ${varName}: 包含占位符，请替换为实际值`);
      allValid = false;
    } else {
      // 只显示前10个字符，保护隐私
      const displayValue = value.length > 10 ? value.substring(0, 10) + '...' : value;
      console.log(`✅ ${varName}: ${displayValue}`);
    }
  }
});

console.log('\n');

if (allValid) {
  console.log('✅ 所有配置都已正确填写！');
  console.log('💡 如果仍有错误，请重启开发服务器：npm run dev');
} else {
  console.log('❌ 配置不完整，请检查上面的错误信息');
  console.log('\n📝 配置格式示例：');
  console.log('VITE_FIREBASE_API_KEY=AIzaSyC1234567890abcdefghijklmnop');
  console.log('VITE_FIREBASE_AUTH_DOMAIN=my-project.firebaseapp.com');
  console.log('VITE_FIREBASE_PROJECT_ID=my-project-id');
  console.log('VITE_FIREBASE_STORAGE_BUCKET=my-project.appspot.com');
  console.log('VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012');
  console.log('VITE_FIREBASE_APP_ID=1:123456789012:web:abc123def456');
}

console.log('\n');
