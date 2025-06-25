# Prompt Helix

An intuitive editor for creating and managing structured prompts for Generative AI. Built with React, TypeScript, and Vite.

## Features

- 🎯 Template-based prompt creation
- 👤 Persona selection and management
- 🔧 Framework integration
- 🎨 Variable handling with syntax highlighting
- 💾 Local storage for saved prompts
- 🌓 Dark mode support
- 🚀 Direct integration with Google Gemini API
- 📱 Responsive design
- 🎮 Interactive tour guide

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Google Gemini API

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/prompt-helix.git
   cd prompt-helix
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file in the root directory:
   ```env
   VITE_GEMINI_API_KEY=your_api_key_here
   ```
   Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run deploy` - Deploy to GitHub Pages

### Project Structure

```
/
├── src/
│   ├── assets/
│   │   └── styles/
│   │       └── index.css
│   ├── components/
│   │   ├── ui/
│   │   │   └── [Generic UI components]
│   │   └── features/
│   │       └── [Feature-specific components]
│   ├── constants/
│   │   └── index.ts
│   ├── hooks/
│   │   └── [Custom hooks]
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   └── main.tsx
├── public/
│   └── [Static assets]
└── [Configuration files]
```

## Deployment

This project is configured for deployment to GitHub Pages:

1. Update the `base` property in `vite.config.ts` to match your repository name:
   ```typescript
   export default defineConfig({
     base: '/your-repo-name/',
     // ...
   })
   ```

2. Deploy to GitHub Pages:
   ```bash
   npm run deploy
   ```

## API Key Security

For security reasons, when deployed to GitHub Pages:
- The application will prompt users to enter their own Gemini API key
- API keys are stored in the browser's localStorage
- No API keys are committed to the repository

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Google Gemini API for AI capabilities
- React team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
