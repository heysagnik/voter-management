# Voter Management System

A React application for searching voter data, deployed on Vercel with MongoDB Atlas.

## Features

- 🔍 **Voter ID Search** - Search by voter ID card number
- 🎨 **Beautiful Landing Page** - Inspired by Indian heritage with Rajwada palace
- 📱 **Responsive Design** - Works on all devices
- ⚡ **Serverless API** - Vercel Edge Functions with MongoDB

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Vercel Serverless Functions
- **Database**: MongoDB Atlas
- **Icons**: Lucide React

## Live Demo

🔗 [https://indori-voters.vercel.app](https://indori-voters.vercel.app)

## Local Development

### Prerequisites

- Node.js (v18 or higher)
- MongoDB Atlas account

### Setup

1. **Install dependencies**
```bash
npm install
```

2. **Create `.env` file in root**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/voter_management
```

3. **Start development server**
```bash
npm run dev
```

4. **Access the app**
- http://localhost:5173

## Deployment

This project is configured for Vercel deployment:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Make sure to add `MONGODB_URI` as an environment variable in Vercel dashboard.

## Project Structure

```
voter-management/
├── src/
│   ├── components/
│   │   ├── LandingPage.jsx
│   │   ├── VoterResult.jsx
│   │   ├── Header.jsx
│   │   ├── VoterCard.jsx
│   │   ├── SearchBar.jsx
│   │   └── Stats.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── api/
│   ├── voters.js
│   └── _lib/
│       └── mongodb.js
├── public/
│   └── painting.jpg
├── vercel.json
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## License

This is made for society use purpose only.
