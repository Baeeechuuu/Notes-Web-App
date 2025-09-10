# SmartNote - Intelligent Note Taking 📝

![SmartNote](https://img.shields.io/badge/SmartNote-App-purple?style=for-the-badge&logo=edit)
![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-blue?style=for-the-badge&logo=typescript)
![Smart Features](https://img.shields.io/badge/Smart-Features-gradient?style=for-the-badge)

**SmartNote** is a modern note-taking application that transforms how you capture, organize, and interact with your thoughts. Built with smart categorization, deadline tracking, and intelligent organization features to help you get the most out of your notes.

## ✨ Key Features

### 🎯 Core Features
- **Smart Categories** - Quick Notes, Checklists, Projects, Meeting Notes, Photo Notes
- **Deadline Tracking** - Calendar integration with deadline indicators
- **Pin Important Notes** - Keep crucial notes at the top
- **Rich Text Editor** - Beautiful writing experience with categories

### 🔗 Smart Capabilities
- **Category Icons** - Visual identification of note types
- **Auto-Organization** - Smart sorting and filtering
- **Tag System** - Flexible tagging for better organization
- **Responsive Design** - Works perfectly on all devices

### 💡 Advanced Features
- **Calendar View** - See all deadlines in calendar format
- **Photo Notes** - Upload images with captions
- **Priority System** - High, medium, low priority levels
- **Status Tracking** - Todo, in progress, completed states

## 🛠️ Technology Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Modern utility-first styling
- **Shadcn UI** - Beautiful component library
- **Clerk Auth** - Secure authentication

### Backend & AI
- **OpenAI API** - Advanced language models
- **Pinecone** - Vector database for RAG
- **Prisma ORM** - Database management
- **AWS Lambda** - Serverless functions
- **AWS S3** - File storage

### Services
- **OpenAI API** - AI-powered features
- **Prisma ORM** - Database management
- **Clerk Auth** - User authentication
- **Vercel** - Deployment platform

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- OpenAI API key
- AWS account

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/aldrich/smartnote.git
   cd smartnote
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env.local` file with your configuration:
   ```env
   # Database
   DATABASE_URL="your-postgresql-url"
   
   # Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your-clerk-key"
   CLERK_SECRET_KEY="your-clerk-secret"
   
   # AI Services
   OPENAI_API_KEY="your-openai-key"
   PINECONE_API_KEY="your-pinecone-key"
   
   # AWS
   AWS_ACCESS_KEY_ID="your-aws-key"
   AWS_SECRET_ACCESS_KEY="your-aws-secret"
   
   # Stripe
   STRIPE_SECRET_KEY="your-stripe-key"
   ```

4. **Database Setup**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Start Development Server**
   ```bash
   npm run dev
   ```

6. **Access Application**
   Open [http://localhost:3000](http://localhost:3000) in your browser

## 📊 Features Overview

### Meeting Intelligence
- **Real-time Transcription** - Accurate speech-to-text conversion
- **Speaker Diarization** - Identify who said what
- **Meeting Analytics** - Duration, participation metrics
- **Audio Playback** - Review meeting recordings

### AI Capabilities
- **Smart Summaries** - Contextual meeting overviews
- **Action Items** - Automatically extracted tasks
- **Key Insights** - Important discussion points
- **Follow-up Suggestions** - AI-recommended next steps

### Productivity Tools
- **Calendar Integration** - Seamless scheduling
- **Task Management** - Sync with popular platforms
- **Team Collaboration** - Share insights instantly
- **Search & Discovery** - Find any meeting content

## 🎨 Customization

The platform supports extensive customization:
- **Custom Branding** - Personalize the interface
- **Bot Configuration** - Adjust AI behavior
- **Integration Settings** - Configure third-party services
- **User Preferences** - Tailor the experience

## 🔒 Security & Privacy

- **Enterprise-grade Security** - SOC 2 compliant
- **Data Encryption** - End-to-end encryption
- **Privacy Controls** - Granular permission settings
- **Compliance Ready** - GDPR and CCPA compliant

## 📈 Pricing Plans

- **Free Tier** - 5 meetings/month
- **Pro Plan** - Unlimited meetings + advanced features
- **Enterprise** - Custom solutions for teams

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- OpenAI for advanced language models
- Vercel for hosting platform
- The open-source community for amazing tools

## 📞 Support

- **Documentation**: [docs.smartmeet-ai.com](https://docs.smartmeet-ai.com)
- **Support Email**: support@smartmeet-ai.com
- **Community**: [Discord Server](https://discord.gg/smartmeet-ai)

---

**Built with ❤️ by Aldrich** | **SmartNote - The Future of Note-Taking**

![Footer](https://img.shields.io/badge/Made%20with-Next.js%20%7C%20TypeScript%20%7C%20AI-purple?style=for-the-badge)