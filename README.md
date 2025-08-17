# AI Meeting Summarizer

An AI-powered meeting notes summarizer and sharer built with Next.js and Google's Gemini API. This application allows you to upload meeting transcripts, generate intelligent summaries using AI, and share them via email.

## 🚀 Features

- 📝 **Upload or paste meeting transcripts** - Support for text files (.txt, .md) and direct input
- 🤖 **AI-powered summarization** - Uses Google's Gemini API for intelligent summaries
- 🎯 **Custom instructions** - Specify how you want the summary formatted
- ✏️ **Editable summaries** - Review and modify AI-generated content
- 📧 **Email sharing** - Send summaries directly to team members
- 🎨 **Clean, responsive UI** - Built with Tailwind CSS
- 📱 **Mobile-friendly** - Works on all devices

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **AI Service**: Google Gemini API
- **Styling**: Tailwind CSS
- **Email**: Nodemailer
- **Notifications**: React Hot Toast
- **Fonts**: Geist Sans & Geist Mono

## 📋 Prerequisites

- Node.js 18+ 
- Google Gemini API key
- Gmail account (for email functionality)

## ⚡ Quick Start

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd ai-meeting-summarizer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   npm run setup
   ```

4. **Configure your API keys** (see detailed setup below)

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Detailed Setup

### 1. Get Your Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key

### 2. Set Up Gmail for Email Sending

1. **Enable 2-Factor Authentication:**
   - Go to your Google Account settings
   - Navigate to Security
   - Enable 2-Step Verification

2. **Generate an App Password:**
   - Go to [Google Account App Passwords](https://support.google.com/accounts/answer/185833)
   - Select "Mail" and "Windows Computer"
   - **App name:** `AI Meeting Summarizer`
   - Click "Generate"
   - Copy the 16-character password

### 3. Configure Environment Variables

Edit the `.env.local` file and replace the placeholder values:

```env
# Replace with your actual Gemini API key
GEMINI_API_KEY=AIzaSyC...your_actual_key_here

# Replace with your Gmail address
EMAIL_USER=your.email@gmail.com

# Replace with your Gmail app password (16 characters)
EMAIL_PASS=abcd efgh ijkl mnop
```

## 📖 How to Use

### 1. Upload or Paste Your Meeting Transcript
- **Upload a file:** Click "Choose file" and select a `.txt` or `.md` file
- **Paste directly:** Type or paste your meeting transcript into the text area

### 2. Add Custom Instructions
Specify how you want the summary formatted. Examples:
- "Summarize in bullet points for executives"
- "Highlight only action items"
- "Create a detailed summary with key decisions"
- "Summarize in 3-4 bullet points for executives"

### 3. Generate Summary
- Click "Generate Summary" to process with AI
- Wait for the AI to create your summary

### 4. Edit and Review
- Review the generated summary
- Make any necessary edits in the editable text area

### 5. Share via Email
- Click "Share via Email"
- Enter recipient email addresses (comma-separated)
- Customize the subject line
- Send the summary

## 🔌 API Routes

- `POST /api/summarize` - Generates AI summary using Gemini
- `POST /api/send-email` - Sends summary via email

## 📁 Project Structure

```
ai-meeting-summarizer/
├── src/
│   └── app/
│       ├── api/
│       │   ├── summarize/
│       │   │   └── route.ts      # AI summarization endpoint
│       │   └── send-email/
│       │       └── route.ts      # Email sending endpoint
│       ├── page.tsx              # Main application component
│       ├── layout.tsx            # Root layout
│       └── globals.css           # Global styles
├── public/                       # Static assets
├── package.json                  # Dependencies and scripts
├── README.md                     # This file
├── SETUP.md                      # Detailed setup guide
├── env.template                  # Environment variables template
└── setup-env.js                  # Environment setup script
```

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard:
   - `GEMINI_API_KEY`
   - `EMAIL_USER`
   - `EMAIL_PASS`
4. Deploy

### Environment Variables for Production

Make sure to add these environment variables in your deployment platform:

- `GEMINI_API_KEY` - Your Google Gemini API key
- `EMAIL_USER` - Your Gmail address
- `EMAIL_PASS` - Your Gmail app password

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run setup` - Run environment setup script

## 🔒 Security Notes

- Never commit your `.env.local` file to version control
- The `.env.local` file is already in `.gitignore`
- Keep your API keys and passwords secure
- Use app passwords instead of your main Gmail password

## 🐛 Troubleshooting

### Common Issues

**"Gemini API key not configured"**
- Make sure your `.env.local` file exists
- Verify the API key is correct and not wrapped in quotes
- Restart the development server after making changes

**"Failed to send email"**
- Verify your Gmail credentials are correct
- Make sure you're using an app password, not your regular password
- Check that 2-factor authentication is enabled

**"Failed to generate summary"**
- Check your internet connection
- Verify your Gemini API key is valid
- Check the browser console for detailed error messages

**Font size issues**
- The application uses 16px font size for better readability
- Text color is set to black for optimal visibility

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

If you encounter any issues:

1. Check the troubleshooting section above
2. Verify all environment variables are set correctly
3. Check the browser console and server logs for errors
4. Open an issue on GitHub with detailed error information

## 🎯 Future Enhancements

- [ ] Support for audio file uploads
- [ ] Multiple AI model options
- [ ] Export to PDF functionality
- [ ] Team collaboration features
- [ ] Meeting scheduling integration
- [ ] Advanced formatting options

---

**Built with ❤️ using Next.js and Google Gemini API**
