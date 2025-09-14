# 🚀 No Service Account Setup Guide

## Step-by-Step Instructions (No Service Account Required)

### 1. Set Up Google Apps Script

1. **Open Google Apps Script**:
   - Go to https://script.google.com/
   - Sign in with your Google account

2. **Create New Project**:
   - Click "New Project"
   - Name it "Creator Program API"

3. **Add the Script Code**:
   - Delete the existing `function myFunction() {}` 
   - Copy and paste the entire code from `google-apps-script.js`
   - Save the project (Ctrl+S)

4. **Deploy as Web App**:
   - Click "Deploy" > "New Deployment"
   - Choose "Web app" as the type
   - Set "Execute as" to "Me"
   - Set "Who has access" to "Anyone"
   - Click "Deploy"
   - **Copy the Web App URL** (something like: https://script.google.com/macros/s/ABCD1234.../exec)

### 2. Configure Your Next.js App

1. **Create Environment File**:
   ```bash
   # In your creator-program folder, create .env.local
   NEXT_PUBLIC_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   ```

2. **Replace YOUR_SCRIPT_ID** with the actual ID from your deployed Apps Script URL

### 3. Configure Google Drive & Sheets Access

The Google Apps Script will automatically have access to:
- ✅ Your Google Spreadsheet (Sheet2): `1A_cFRqW5Ee2I6kQ7V8UND6_xkECXg0_J6iutuR_Lkp0`
- ✅ Your Google Drive Folder: `1WgtRroiFhhtVvWFWWJDtWwlf9T8vQU2k`

**No additional permissions needed** - the script runs with your Google account permissions.

### 4. Test Your Setup

1. **Start your Next.js app**:
   ```bash
   npm run dev
   ```

2. **Open http://localhost:3000**

3. **Fill out the form** with test data and submit

4. **Check your spreadsheet** - data should appear in Sheet2

5. **Check your Drive folder** - uploaded images should appear there

### 5. Production Deployment

When deploying to Vercel, Netlify, etc.:
1. Add the environment variable: `NEXT_PUBLIC_APPS_SCRIPT_URL`
2. No other configuration needed!

## ✅ Benefits of This Approach

- 🚫 **No Service Account** required
- 🔒 **Secure** - runs with your Google permissions
- 🚀 **Simple** - just one environment variable
- 💰 **Free** - no additional costs
- 🔄 **Real-time** - immediate updates to sheets/drive

## 🛠️ Troubleshooting

**If form submission fails:**
1. Check that your Apps Script URL is correct in `.env.local`
2. Ensure your Apps Script is deployed as a web app with "Anyone" access
3. Check the browser console for error messages
4. Verify Sheet2 exists in your spreadsheet

**If files don't upload:**
1. Make sure your Drive folder has the correct ID
2. Check that the folder permissions allow the Apps Script to write

## 📋 What Happens When Form is Submitted

1. Form data is sent to Google Apps Script
2. Apps Script generates ref ID and timestamp
3. Images are uploaded to your Drive folder
4. All data is written to Sheet2 in your spreadsheet
5. Success response with ref ID is returned to user

**Your Creator Program now works without any service account! 🎉**
