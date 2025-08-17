const fs = require('fs');
const path = require('path');

console.log('🚀 AI Meeting Summarizer - Environment Setup\n');

// Check if .env.local already exists
const envPath = path.join(__dirname, '.env.local');
if (fs.existsSync(envPath)) {
  console.log('⚠️  .env.local already exists. Please edit it manually or delete it first.\n');
  console.log('Required environment variables:');
  console.log('- GEMINI_API_KEY: Your Google Gemini API key');
  console.log('- EMAIL_USER: Your Gmail address');
  console.log('- EMAIL_PASS: Your Gmail app password\n');
  process.exit(0);
}

// Create .env.local from template
const templatePath = path.join(__dirname, 'env.template');
if (fs.existsSync(templatePath)) {
  fs.copyFileSync(templatePath, envPath);
  console.log('✅ Created .env.local from template\n');
  console.log('📝 Next steps:');
  console.log('1. Get your Gemini API key from: https://makersuite.google.com/app/apikey');
  console.log('2. Set up Gmail app password: https://support.google.com/accounts/answer/185833');
  console.log('3. Edit .env.local and replace the placeholder values with your actual credentials\n');
} else {
  console.log('❌ env.template not found. Creating basic .env.local...\n');
  
  const envContent = `# Gemini AI API Key
# Get your API key from: https://makersuite.google.com/app/apikey
GEMINI_API_KEY=your_gemini_api_key_here

# Email Configuration (Gmail)
# Use an app password for Gmail: https://support.google.com/accounts/answer/185833
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password_here
`;
  
  fs.writeFileSync(envPath, envContent);
  console.log('✅ Created .env.local\n');
  console.log('📝 Next steps:');
  console.log('1. Get your Gemini API key from: https://makersuite.google.com/app/apikey');
  console.log('2. Set up Gmail app password: https://support.google.com/accounts/answer/185833');
  console.log('3. Edit .env.local and replace the placeholder values with your actual credentials\n');
}

console.log('🔧 To run the setup script: node setup-env.js');
console.log('🚀 To start the development server: npm run dev');
