'use client';

import { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';

export default function Home() {
  const [transcript, setTranscript] = useState('');
  const [customPrompt, setCustomPrompt] = useState('');
  const [summary, setSummary] = useState('');
  const [editableSummary, setEditableSummary] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [emailData, setEmailData] = useState({
    recipients: '',
    subject: 'Meeting Summary'
  });

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setTranscript(text);
      };
      reader.readAsText(file);
    }
  };

  const generateSummary = async () => {
    if (!transcript.trim() || !customPrompt.trim()) {
      toast.error('Please provide both transcript and custom prompt');
      return;
    }

    setIsGenerating(true);
    try {
      const response = await fetch('/api/summarize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          transcript,
          customPrompt,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSummary(data.summary);
        setEditableSummary(data.summary);
        toast.success('Summary generated successfully!');
      } else {
        toast.error(data.error || 'Failed to generate summary');
      }
    } catch (error) {
      console.error('Error generating summary:', error);
      toast.error('Failed to generate summary');
    } finally {
      setIsGenerating(false);
    }
  };

  const sendEmail = async () => {
    if (!emailData.recipients.trim() || !editableSummary.trim()) {
      toast.error('Please provide recipients and summary content');
      return;
    }

    setIsSending(true);
    try {
      const recipients = emailData.recipients.split(',').map(email => email.trim());
      
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          recipients,
          subject: emailData.subject,
          content: editableSummary,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success('Email sent successfully!');
        setShowEmailForm(false);
        setEmailData({ recipients: '', subject: 'Meeting Summary' });
      } else {
        toast.error(data.error || 'Failed to send email');
      }
    } catch (error) {
      console.error('Error sending email:', error);
      toast.error('Failed to send email');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <Toaster position="top-right" />
      
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          AI Meeting Summarizer
        </h1>

        {/* Transcript Input Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Upload Meeting Transcript</h2>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload Text File
            </label>
            <input
              type="file"
              accept=".txt,.md"
              onChange={handleFileUpload}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Or Paste Transcript Here
            </label>
            <textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="Paste your meeting transcript here..."
              className="w-full h-32 p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base font-normal resize-none"
              style={{ fontSize: '16px', lineHeight: '1.5', color: '#000000' }}
            />
          </div>
        </div>

        {/* Custom Prompt Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Custom Instructions</h2>
          <textarea
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder="e.g., 'Summarize in bullet points for executives' or 'Highlight only action items'"
            className="w-full h-20 p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base font-normal resize-none"
            style={{ fontSize: '16px', lineHeight: '1.5', color: '#000000' }}
          />
        </div>

        {/* Generate Button */}
        <div className="text-center mb-6">
          <button
            onClick={generateSummary}
            disabled={isGenerating || !transcript.trim() || !customPrompt.trim()}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-base"
          >
            {isGenerating ? 'Generating Summary...' : 'Generate Summary'}
          </button>
        </div>

        {/* Summary Section */}
        {summary && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Generated Summary</h2>
            <textarea
              value={editableSummary}
              onChange={(e) => setEditableSummary(e.target.value)}
              className="w-full h-64 p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base font-normal resize-none"
              placeholder="Generated summary will appear here..."
              style={{ 
                fontSize: '16px', 
                lineHeight: '1.5',
                fontFamily: 'inherit',
                color: '#000000'
              }}
            />
            
            <div className="mt-4 flex gap-4">
              <button
                onClick={() => setShowEmailForm(true)}
                className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 text-base"
              >
                Share via Email
              </button>
              <button
                onClick={() => {
                  setSummary('');
                  setEditableSummary('');
                  setTranscript('');
                  setCustomPrompt('');
                }}
                className="bg-gray-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-700 text-base"
              >
                Start Over
              </button>
            </div>
          </div>
        )}

        {/* Email Form */}
        {showEmailForm && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Share Summary</h2>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Recipient Emails (comma-separated)
              </label>
              <input
                type="text"
                value={emailData.recipients}
                onChange={(e) => setEmailData({ ...emailData, recipients: e.target.value })}
                placeholder="email1@example.com, email2@example.com"
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
                style={{ fontSize: '16px', color: '#000000' }}
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subject
              </label>
              <input
                type="text"
                value={emailData.subject}
                onChange={(e) => setEmailData({ ...emailData, subject: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
                style={{ fontSize: '16px', color: '#000000' }}
              />
            </div>

            <div className="flex gap-4">
              <button
                onClick={sendEmail}
                disabled={isSending}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 text-base"
              >
                {isSending ? 'Sending...' : 'Send Email'}
              </button>
              <button
                onClick={() => setShowEmailForm(false)}
                className="bg-gray-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-700 text-base"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
