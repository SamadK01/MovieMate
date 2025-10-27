#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🎬 MovieMate Setup Script');
console.log('========================\n');

// Check if .env file exists
const envPath = path.join(__dirname, '.env');
if (!fs.existsSync(envPath)) {
  console.log('📝 Creating .env file...');
  const envContent = `# TMDb API Configuration
# Get your API key from: https://www.themoviedb.org/settings/api
TMDB_API_KEY=your_tmdb_api_key_here
`;
  
  fs.writeFileSync(envPath, envContent);
  console.log('✅ .env file created successfully!');
  console.log('⚠️  Please update the TMDB_API_KEY with your actual API key\n');
} else {
  console.log('✅ .env file already exists\n');
}

// Check if node_modules exists
const nodeModulesPath = path.join(__dirname, 'node_modules');
if (!fs.existsSync(nodeModulesPath)) {
  console.log('📦 Installing dependencies...');
  console.log('Run: npm install\n');
} else {
  console.log('✅ Dependencies are installed\n');
}

// Check iOS pods
const iosPodsPath = path.join(__dirname, 'ios', 'Pods');
if (!fs.existsSync(iosPodsPath)) {
  console.log('🍎 iOS pods not installed');
  console.log('Run: cd ios && pod install && cd ..\n');
} else {
  console.log('✅ iOS pods are installed\n');
}

console.log('🚀 Setup complete! Next steps:');
console.log('1. Get your TMDb API key from: https://www.themoviedb.org/settings/api');
console.log('2. Update the TMDB_API_KEY in your .env file');
console.log('3. Run: npm run ios (for iOS) or npm run android (for Android)');
console.log('4. Enjoy your MovieMate app! 🎉\n');
