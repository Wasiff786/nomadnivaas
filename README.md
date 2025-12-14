# 🏔️ NomadNivaas - AI-Native Travel Concierge

<p align="center">
  <img src="https://img.shields.io/badge/React-18.2-blue?logo=react" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/Firebase-9.0-orange?logo=firebase" alt="Firebase">
  <img src="https://img.shields.io/badge/Gemini_AI-2.0-green?logo=google" alt="Gemini AI">
  <img src="https://img.shields.io/badge/Vite-5.0-purple?logo=vite" alt="Vite">
</p>

NomadNivaas is an **AI-Native Travel Concierge** that democratizes personalized travel by combining **Google's Gemini AI** with **Firebase** ecosystem. It doesn't just list hotels—it acts as a smart companion that understands intent, language, and context.

## ✨ Features

### 🤖 AI-Powered
- **Gemini AI Chatbot** - 24/7 travel assistant that answers queries and suggests itineraries
- **AI Recommendation Engine** - Intent-based discovery (Vibe + Budget → Perfect packages)
- **Real-time Hindi Translation** - Entire platform speaks Hindi with one click

### 🔥 Firebase Integrated
- **Authentication** - Secure Google Sign-In
- **Cloud Firestore** - Real-time database for packages, users, bookings
- **Firebase Storage** - High-resolution travel images

### 🗺️ More Features
- **Google Maps Integration** - Interactive maps for every destination
- **3D Hero Section** - Immersive visual experience
- **Admin Dashboard** - Complete CMS for package management
- **Responsive Design** - Beautiful on all devices

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| Frontend | React 18, TypeScript, Vite |
| Styling | Tailwind CSS, Framer Motion |
| AI | Google Gemini 2.0 Flash |
| Backend | Firebase (Auth, Firestore, Storage) |
| Maps | Google Maps Embed API |
| Admin | PHP (Firestore REST API) |

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Firebase account
- Google AI Studio API key

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Wasiff786/nomadnivaas.git
cd nomadnivaas
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```
Edit `.env` with your actual API keys:
```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
VITE_GEMINI_API_KEY=your_gemini_api_key
```

4. **Run development server**
```bash
npm run dev
```

5. **Build for production**
```bash
npm run build
```

## 📁 Project Structure

```
nomadnivaas/
├── components/          # React components
│   ├── AIChatbot.tsx   # Gemini-powered chatbot
│   ├── AISuggestions.tsx # AI recommendation engine
│   ├── Hero3D.tsx      # 3D hero section
│   └── ...
├── config/
│   └── firebase.ts     # Firebase configuration
├── contexts/
│   ├── TravelContext.tsx # Global state management
│   └── ThemeContext.tsx  # Dark/Light mode
├── services/
│   ├── authService.ts  # Authentication
│   ├── packageService.ts # Firestore CRUD
│   └── translationService.ts # AI translation
├── pages/
│   ├── Home.tsx        # Main landing page
│   ├── PackageDetails.tsx # Package detail view
│   └── Profile.tsx     # User profile
├── admintour/          # PHP Admin panel
│   ├── index.php       # Packages management
│   ├── users.php       # Users list
│   ├── bookings.php    # Bookings management
│   └── edit.php        # Package editor
└── .env.example        # Environment template
```

## 🔒 Security

- All API keys are stored in environment variables
- `.env` file is gitignored
- Firebase security rules protect data
- Admin panel uses Firestore REST API with API key

## 🎯 Google Technologies Used

1. **Gemini 2.0 Flash API** - Chatbot, Translation, Recommendations
2. **Firebase Authentication** - Google Sign-In
3. **Cloud Firestore** - Real-time NoSQL database
4. **Firebase Storage** - Media hosting
5. **Google Maps Embed API** - Location visualization

## 📱 Screenshots

| Home Page | AI Chatbot | Package Details |
|-----------|------------|-----------------|
| Hero + Search | Gemini AI Assistant | Map + Itinerary |

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Team

**Team Digii** - Open Innovation Hackathon

---

<p align="center">
  Made with ❤️ using Google Cloud Technologies
</p>
