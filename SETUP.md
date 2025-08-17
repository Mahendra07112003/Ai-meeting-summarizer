# Setup Guide - AI Meeting Summarizer

## Quick Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the setup script:**
   ```bash
   npm run setup
   ```

3. **Configure your environment variables** (see detailed instructions below)

4. **Start the development server:**
   ```bash
   npm run dev
   ```

## Detailed Environment Configuration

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
   - **App name: `AI Meeting Summarizer`**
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

### 4. Test Your Configuration

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Open [http://localhost:3000](http://localhost:3000)

3. Try uploading a sample transcript and generating a summary

## Troubleshooting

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

### Environment File Location

The `.env.local` file should be in your project root directory:
```
ai-meeting-summarizer/
├── .env.local          ← Your environment variables go here
├── package.json
├── src/
└── ...
```

### Security Notes

- Never commit your `.env.local` file to version control
- The `.env.local` file is already in `.gitignore`
- Keep your API keys and passwords secure
- Use app passwords instead of your main Gmail password

## Next Steps

After successful setup:

1. **Test the application** with a sample meeting transcript
2. **Customize the prompts** for your specific use cases
3. **Deploy to production** (see README.md for deployment instructions)
4. **Share with your team** and start summarizing meetings!

## Support

If you encounter issues:
1. Check the troubleshooting section above
2. Verify all environment variables are set correctly
3. Check the browser console and server logs for errors
4. Open an issue on GitHub with detailed error information
