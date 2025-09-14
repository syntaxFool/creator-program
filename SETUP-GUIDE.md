# 🎨 Creator Program Setup Guide

## Quick Start

Your Creator Program application is now ready! Here's what has been created:

### ✅ What's Built
- **Modern CLAPP-inspired Design**: Clean, professional interface with orange accent colors
- **Comprehensive Influencer Form**: Collects all necessary details including:
  - Personal information (name, email, phone, location)
  - Social media handles (Instagram, TikTok, YouTube)
  - Follower count and content types
  - Collaboration interests and experience level
  - Availability schedule
- **Google Sheets Integration**: Automatically stores form submissions
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **Form Validation**: Client and server-side validation
- **Success/Error Handling**: User-friendly feedback messages

### 🚀 Running the Application

1. **Start the development server:**
   ```powershell
   cd "d:\dPGRM\codeProject\vsCode\creator-program"
   npm run dev
   ```

2. **Open your browser and visit:**
   ```
   http://localhost:3000
   ```

### 🔧 Environment Setup

1. **Create `.env.local` file:**
   Copy `.env.local.example` to `.env.local` and fill in your Google Sheets credentials:

   ```env
   GOOGLE_CLIENT_EMAIL=your-service-account@project.iam.gserviceaccount.com
   GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYourKey\n-----END PRIVATE KEY-----"
   GOOGLE_SPREADSHEET_ID=1A_cFRqW5Ee2I6kQ7V8UND6_xkECXg0_J6iutuR_Lkp0
   GOOGLE_DRIVE_FOLDER_ID=1WgtRroiFhhtVvWFWWJDtWwlf9T8vQU2k
   ```

2. **Google Sheets & Drive Setup:**
   - **Google Spreadsheet**: https://docs.google.com/spreadsheets/d/1A_cFRqW5Ee2I6kQ7V8UND6_xkECXg0_J6iutuR_Lkp0/edit?gid=559627835#gid=559627835
   - **Google Drive Folder**: https://drive.google.com/drive/folders/1WgtRroiFhhtVvWFWWJDtWwlf9T8vQU2k?usp=sharing
   - Create a service account in Google Cloud Console
   - Enable Google Sheets API and Google Drive API
   - Download the service account key
   - Share both the spreadsheet and drive folder with the service account email

### 📊 Spreadsheet Structure

The application will automatically create headers in your spreadsheet with the new structure:

**System-Generated Fields (Backend):**
- Ref ID (unique reference like REF20250913-1234)
- Timestamp (ISO format)
- Current Location (Google Maps URL)

**Personal Information:**
- Full Name (required)
- Email Address (required)
- Contact Number (10 digits, required)
- Based In (location)

**Social Media Presence:**
- Instagram Username (required, without @)
- YouTube Username (required)
- Profile Screenshot (image upload)
- Insights Overview (30 days) (image upload)
- Post/Reel Insights (30 days) (image upload)
- Audience Section (30 days) (image upload)

**Content & Collaboration:**
- Services Availed 1
- Services Availed 2 (optional)
- Collaboration Interests (free text)
- Note (optional)
- Status (automatically set to "Pending")

### 🎨 Design Features

**CLAPP-Inspired Elements:**
- Clean, modern interface with subtle gradients
- Orange primary color scheme (#f97316)
- Rounded corners and soft shadows
- Intuitive form layout with icons
- Smooth animations and transitions
- Mobile-first responsive design

### 🛠️ Built With

- **Next.js 14** - React framework
- **Tailwind CSS** - Styling
- **Google Sheets API** - Data storage
- **Lucide React** - Icons
- **React Hooks** - State management

### 📝 Form Fields Included

**System-Generated (Backend Only):**
- Ref ID: Unique reference for tracking (REF20250913-1234 format)
- Timestamp: Exact submission time
- Current Location: Google Maps URL based on geolocation or address

**Personal Information:**
- Full Name (required)
- Email Address (required, validated format)
- Contact Number (required, exactly 10 digits)
- Based In (city/country)

**Social Media Presence:**
- Instagram Username (required, @ automatically removed)
- YouTube Username (optional)
- Profile Screenshot (JPEG/PNG upload)
- Insights Overview (30 days) (JPEG/PNG upload)
- Post/Reel Insights (30 days) (JPEG/PNG upload)  
- Audience Section (30 days) (JPEG/PNG upload)

**Content & Collaboration:**
- Services Availed 1 (e.g., "Haircut")
- Services Availed 2 (optional)
- Collaboration Interests (free text about preferred partnerships)
- Note (optional additional information)

### 🚀 Deployment Options

**Vercel (Recommended):**
1. Push code to GitHub
2. Connect to Vercel
3. Add environment variables
4. Deploy

**Other Options:**
- Netlify
- Railway
- DigitalOcean App Platform

### 🔄 Next Steps

1. **Configure Google Sheets**: Set up your service account and spreadsheet
2. **Customize Branding**: Update colors, logo, and salon information
3. **Test Form Submissions**: Verify data flows correctly to your spreadsheet
4. **Deploy to Production**: Choose a hosting platform
5. **Share with Influencers**: Start collecting applications!

### 📧 Support

The application includes error handling and user feedback. Check the console logs for debugging information during development.

---

**Your Creator Program application is ready to help you connect with influencers and grow your salon's reach! 🎉**
