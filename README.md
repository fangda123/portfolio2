# 🚀 Futuristic Portfolio

A modern, futuristic portfolio website built with React, featuring multi-language support and AI-powered chat assistant.

## ✨ Features

- **Futuristic Design**: Cyberpunk-inspired UI with neon effects, animated gradients, and smooth transitions
- **Multi-Language Support**: Support for 5 languages (English, Thai, Chinese, Arabic, Russian)
- **AI Chat Assistant**: Interactive chatbot that can answer questions about experience and skills
- **Responsive Design**: Fully responsive and mobile-friendly
- **Smooth Animations**: Powered by Framer Motion for fluid animations
- **Custom Cursor**: Interactive custom cursor effect
- **Particle Background**: Dynamic particle system for immersive experience

## 🛠️ Technologies

- **React 18**: Modern React with hooks
- **Redux Toolkit**: State management for chat functionality
- **Framer Motion**: Animation library
- **React Icons**: Icon library
- **CSS3**: Advanced styling with gradients, animations, and effects

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## 🌐 Multi-Language Support

The portfolio supports 5 languages:
- 🇬🇧 English
- 🇹🇭 Thai (ไทย)
- 🇨🇳 Chinese (中文)
- 🇸🇦 Arabic (العربية)
- 🇷🇺 Russian (Русский)

Language preference is saved in localStorage and persists across sessions.

## 🤖 AI Chat Assistant

The AI chat assistant uses an external API to provide intelligent responses about:
- Professional experience
- Technical skills
- Projects and achievements
- Education and languages

Chat history is saved locally and can be cleared at any time.

## 🎨 Customization

### Colors
Edit CSS variables in `src/App.css`:
```css
:root {
  --primary-color: #00ffff;
  --secondary-color: #ff00ff;
  --accent-color: #00ff88;
  /* ... */
}
```

### Personal Information
Update your information in:
- `src/data/personalInfo.js` (default data)
- `src/translations/personalInfo/` (language-specific translations)

### Chat API
Configure the chat API in `src/features/chat/ChatBotAPI.js`:
```javascript
const apiUrl = 'YOUR_API_URL';
const apiToken = 'YOUR_API_TOKEN';
```

## 📱 Responsive Breakpoints

- Desktop: 1024px+
- Tablet: 768px - 1023px
- Mobile: < 768px

## 🚀 Deployment

### Build
```bash
npm run build
```

### Deploy to Netlify/Vercel
1. Connect your repository
2. Set build command: `npm run build`
3. Set publish directory: `build`

### Deploy to GitHub Pages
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

## 📄 License

MIT License - feel free to use this template for your own portfolio!

## 👨‍💻 Author

**Jakkrich Suwannarak**
- Email: www.fangda@gmail.com
- LinkedIn: [linkedin.com/in/jakkrich-suwannarak-116166280](https://linkedin.com/in/jakkrich-suwannarak-116166280)
- Website: www.iotstart.me

---

Built with ❤️ and React


