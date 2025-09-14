# Creator Program - Salon Influencer Management

A modern web application built with Next.js for managing salon influencer partnerships and creator programs.

## Features

- 🎨 Modern CLAPP-inspired design
- 📝 Influencer registration form
- 📊 Google Sheets integration
- 📱 Fully responsive design
- ⚡ Built with Next.js and Tailwind CSS

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
Create a `.env.local` file with:
```
GOOGLE_CLIENT_EMAIL=your-service-account-email
GOOGLE_PRIVATE_KEY=your-private-key
GOOGLE_SPREADSHEET_ID=your-spreadsheet-id
```

3. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Environment Setup

1. Create a Google Service Account
2. Enable Google Sheets API
3. Create a Google Spreadsheet for storing influencer data
4. Share the spreadsheet with your service account email

## Project Structure

```
creator-program/
├── components/           # React components
├── lib/                 # Utility functions and API clients
├── pages/               # Next.js pages
├── styles/              # Global styles
└── public/              # Static assets
```
