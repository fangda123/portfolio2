# 🚀 Setup Instructions

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm start
```

The application will open at [http://localhost:3000](http://localhost:3000)

### 3. Build for Production
```bash
npm run build
```

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── index.html          # HTML template
│   └── manifest.json       # PWA manifest
├── src/
│   ├── components/         # React components
│   │   ├── Hero.js        # Hero section with profile
│   │   ├── Skills.js      # Skills showcase
│   │   ├── Experience.js  # Work experience timeline
│   │   ├── ChatBot.js     # AI chat assistant
│   │   └── LanguageSwitcher.js  # Language selector
│   ├── context/
│   │   └── LanguageContext.js   # Multi-language context
│   ├── features/
│   │   └── chat/
│   │       ├── ChatBotAPI.js    # Chat API integration
│   │       └── chatSlice.js     # Redux chat state
│   ├── store/
│   │   └── store.js       # Redux store configuration
│   ├── data/
│   │   └── personalInfo.js      # Default personal data
│   ├── translations/
│   │   └── personalInfo/        # Language translations
│   │       ├── en.js     # English
│   │       ├── th.js     # Thai
│   │       ├── zh.js     # Chinese
│   │       ├── ar.js     # Arabic
│   │       └── ru.js     # Russian
│   ├── App.js             # Main App component
│   ├── App.css            # Main styles
│   ├── index.js           # Entry point
│   └── index.css          # Global styles
├── package.json
└── README.md
```

## 🎨 Customization Guide

### Update Personal Information

Edit the files in `src/translations/personalInfo/` for each language:

```javascript
// src/translations/personalInfo/en.js
const personalInfo = {
  personalInfo: {
    name: 'Your Name',
    nickname: 'Your Nickname',
    title: 'Your Title',
    // ... more fields
  },
  skills: {
    // ... your skills
  },
  experience: [
    // ... your experience
  ]
};
```

### Change Colors

Edit CSS variables in `src/App.css`:

```css
:root {
  --primary-color: #00ffff;      /* Cyan */
  --secondary-color: #ff00ff;    /* Magenta */
  --accent-color: #00ff88;       /* Green */
  --bg-dark: #0a0a0f;           /* Dark background */
  --bg-darker: #050508;         /* Darker background */
}
```

### Configure Chat API

Edit `src/features/chat/ChatBotAPI.js`:

```javascript
// Line 77-78
const apiToken = process.env.REACT_APP_CHATBOT_API_TOKEN || 'your-token';
const apiUrl = 'your-api-url';
```

Or create a `.env.local` file:

```env
REACT_APP_CHATBOT_API_URL=https://your-api-url.com
REACT_APP_CHATBOT_API_TOKEN=your-api-token
```

## 🌐 Supported Languages

- 🇬🇧 English (en)
- 🇹🇭 Thai (th) - Default
- 🇨🇳 Chinese (zh)
- 🇸🇦 Arabic (ar) - RTL support
- 🇷🇺 Russian (ru)

## 🎯 Features

### 1. Hero Section
- Animated gradient background
- Mouse-following orbs
- Profile information
- Contact links
- Key strengths

### 2. Skills Section
- Categorized skills display
- Hover animations
- Top skills highlight
- Responsive grid layout

### 3. Experience Timeline
- Vertical timeline layout
- Expandable achievements
- Education section
- Languages section

### 4. AI Chat Assistant
- Floating chat button
- Real-time messaging
- Chat history (localStorage)
- Quick question buttons
- Typing indicator

### 5. Language Switcher
- 5 language support
- Persistent selection
- RTL support for Arabic
- Smooth transitions

## 🚀 Deployment

### Netlify
1. Push code to GitHub
2. Connect repository to Netlify
3. Build command: `npm run build`
4. Publish directory: `build`

### Vercel
1. Push code to GitHub
2. Import project to Vercel
3. Framework: Create React App
4. Deploy

### GitHub Pages
```bash
npm install gh-pages --save-dev
```

Add to `package.json`:
```json
"homepage": "https://yourusername.github.io/portfolio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

Deploy:
```bash
npm run deploy
```

## 🐛 Troubleshooting

### Port already in use
```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
PORT=3001 npm start
```

### Module not found
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build errors
```bash
# Clear build cache
rm -rf build
npm run build
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🔧 Development Tips

1. **Hot Reload**: Changes auto-reload in development
2. **Console Logs**: Check browser console for chat API logs
3. **Redux DevTools**: Install extension for state debugging
4. **Responsive Testing**: Use browser DevTools device mode

## 📞 Support

For issues or questions:
- Check README.md
- Review code comments
- Check browser console for errors

---

Happy coding! 🎉


