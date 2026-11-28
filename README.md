# My Portfolio - Next.js

A modern, responsive portfolio website built with Next.js 14, TypeScript, and Tailwind CSS. This portfolio showcases my projects, skills, and includes interactive features like an AI chat agent and real-time chat rooms.

## 🌟 Features

### 🎨 **Modern Design**

- **Responsive Layout** - Works perfectly on desktop, tablet, and mobile
- **Dark/Light Mode** - Toggle between themes with smooth transitions
- **Smooth Animations** - Page transitions and scroll effects
- **Modern UI Components** - Clean, professional design

### 🤖 **AI Integration**

- **Simple AI Agent** - Interactive chat with AI assistant
- **Personal Context** - AI remembers user information during conversations
- **Voice Input** - Speech-to-text functionality
- **Markdown Support** - Rich text formatting in AI responses

### 💬 **Real-time Chat**

- **Multi-room Chat** - Join different chat rooms
- **WebSocket Connection** - Real-time messaging
- **User Presence** - See who's online
- **Auto-reconnection** - Handles connection drops gracefully

### 📱 **Interactive Features**

- **Project Showcase** - Detailed project cards with live demos
- **Skills Section** - Animated skill bars and technology icons
- **Contact Forms** - Multiple ways to get in touch
- **Resume Download** - PDF resume download functionality

## Getting started

Follow the [contributor setup guide](guide/START_HERE.md) to install from the lockfile and run the app. See the [environment variables reference](guide/ENV_TEMPLATE.md) for feature-specific configuration.

## 🛠️ Tech Stack

### **Frontend**

- **Framework:** Next.js App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** FontAwesome
- **Fonts:** Geist, Caveat, Kalam
- **State Management:** React Hooks

### **Features & Libraries**

- **AI Chat:** Custom AI integration with markdown support
- **WebSocket:** Native WebSocket for real-time chat
- **Speech Recognition:** Web Speech API
- **Animations:** CSS transitions and transforms
- **Responsive Design:** Mobile-first approach

### **Development Tools**

- **Linting:** ESLint
- **Type Checking:** TypeScript
- **Package Manager:** npm
- **Version Control:** Git

## Project structure

The [contributor setup guide](guide/START_HERE.md#where-to-make-changes) maps the main routes, data files and visual entry points.

## 🌐 Pages & Features

### **Main Portfolio**

- **Homepage** (`/`) - Hero section, about, skills, projects
- **Projects** - Detailed project showcases with live demos
- **Contact** - Multiple contact methods and forms

### **Interactive Playground**

- **AI Agent** (`/playground/simple-ai-agent`) - Chat with AI assistant
- **Chat Room** (`/playground/chat-room`) - Real-time multi-user chat

## Configuration

Use the [environment variables reference](guide/ENV_TEMPLATE.md) for admin, blog, AI and chat configuration.

## 🎨 Customization

### **Colors & Themes**

Edit `src/app/globals.css` to customize:

- Color schemes
- Dark/light mode colors
- Font families
- Animations

### **Content**

Update personal information in:

- `public/data/portfolio.json` - Portfolio content
- `src/app/components/` - Individual components
- `public/` - Images and resume

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints:

- **Mobile:** < 768px
- **Tablet:** 768px - 1024px
- **Desktop:** > 1024px

## 🚀 Deployment

### **Vercel (Recommended)**

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### **Other Platforms**

The app can be deployed to any platform supporting Next.js:

- Netlify
- AWS Amplify
- Railway
- Docker

### **Build for Production**

```bash
npm run build
npm start
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and the [dil-ui migration plan](guide/DIL_UI_MIGRATION.md).

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**[Your Name]**

- Portfolio: [https://yourportfolio.com](https://yourportfolio.com)
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)
- Email: your.email@example.com

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [FontAwesome](https://fontawesome.com/) - Icons and fonts
- [Vercel](https://vercel.com/) - Deployment platform

---

⭐ **Star this repo if you found it helpful!**
