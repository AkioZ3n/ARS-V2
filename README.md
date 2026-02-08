# Axion Remote Services

A modern, professional website for Axion Remote Services - providing precision accounting, bookkeeping, audit support, and CAD drafting services globally.

![Axion Remote Services](https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6)

## 🚀 Features

- **Modern Design**: Clean, professional UI with smooth animations and responsive layout
- **Service Showcase**: Comprehensive display of accounting, data, and drafting services
- **Contact Form**: Integrated contact form with Formspree for lead generation
- **Global Delivery**: Interactive section highlighting worldwide service coverage
- **SEO Optimized**: Proper meta tags and semantic HTML for search engine visibility
- **Fast Performance**: Built with Vite and React for optimal loading speeds

## 🛠️ Technology Stack

- **Frontend Framework**: React 19.2.4 with TypeScript
- **Build Tool**: Vite 6.2.0
- **Styling**: Tailwind CSS (via CDN)
- **Icons**: Lucide React
- **Fonts**: Inter & JetBrains Mono (Google Fonts)
- **Form Handling**: Formspree
- **Optional**: ElevenLabs Conversational AI Widget

## 📋 Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** or **yarn**

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/AkioZ3n/ARS-V2.git
cd ARS-V2
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Copy the example environment file and add your API keys:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your keys:

```env
GEMINI_API_KEY=your_gemini_api_key_here
ELEVENLABS_AGENT_ID=your_elevenlabs_agent_id_here
```

> **Note**: Get your Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey)

### 4. Run the Development Server

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### 5. Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

### 6. Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
ARS/
├── components/          # React components
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Hero section
│   ├── Services.tsx    # Services showcase
│   ├── Contact.tsx     # Contact form
│   └── ...
├── App.tsx             # Main application component
├── index.tsx           # Application entry point
├── index.html          # HTML template
├── index.css           # Global styles
├── types.ts            # TypeScript type definitions
├── vite.config.ts      # Vite configuration
├── tsconfig.json       # TypeScript configuration
└── package.json        # Project dependencies

```

## 🎨 Customization

### Updating Colors

The color scheme is defined in `index.html` within the Tailwind configuration. Key colors:

- **Primary**: `#0F172A` (Slate 900)
- **Accent**: `#1D4ED8` (Corporate Blue)
- **Gold**: `#D4AF37` (Metallic Gold)

### Modifying Services

Edit `components/Services.tsx` to update the services offered.

### Contact Form

The contact form uses Formspree. To use your own form:

1. Sign up at [Formspree](https://formspree.io)
2. Create a new form
3. Update the form endpoint in `components/Contact.tsx` (line 19)

## 🔒 Security Notes

- Never commit `.env.local` to version control
- The `.gitignore` file is configured to exclude sensitive files
- API keys should be kept private and rotated regularly

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📧 Contact

For questions or support, please use the contact form on the website or open an issue in this repository.

## 🙏 Acknowledgments

- Built with [React](https://react.dev/)
- Powered by [Vite](https://vitejs.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Lucide](https://lucide.dev/)

