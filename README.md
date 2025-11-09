# 💪 AI Fitness Coach App

An AI-powered fitness assistant built with **Next.js 14** that generates **personalized workout and diet plans** using OpenAI's GPT models. Features voice narration, AI-generated images, and a beautiful modern UI.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-38bdf8)
![OpenAI](https://img.shields.io/badge/OpenAI-API-412991)

## ✨ Features

### 🎯 Personalized Plan Generation
- **User Profile Input**: Name, age, gender, height, weight
- **Fitness Goals**: Weight loss, muscle gain, maintenance, endurance, flexibility
- **Fitness Level**: Beginner, intermediate, advanced
- **Workout Location**: Home, gym, outdoor
- **Dietary Preferences**: Vegetarian, non-vegetarian, vegan, keto
- **Optional Fields**: Medical history, stress level

### 🤖 AI-Powered Content
- **7-Day Workout Plans**: Detailed exercises with sets, reps, rest times, and form notes
- **Daily Diet Plans**: Complete meal breakdown with calorie estimates
- **AI Tips & Motivation**: Personalized lifestyle and fitness advice
- **Daily Motivation Quotes**: Fresh AI-generated quotes each day

### 🎨 Advanced Features
- **🔊 Text-to-Speech**: Listen to your workout or diet plan using ElevenLabs API
- **🖼️ AI Image Generation**: Click any exercise or meal to see AI-generated images using DALL-E 3
- **📄 PDF Export**: Download your complete fitness plan as a professional PDF
- **💾 Local Storage**: Plans are automatically saved and persist across sessions
- **🔄 Regenerate Plan**: Create a new plan anytime
- **🌗 Dark/Light Mode**: Toggle between themes with smooth transitions
- **✨ Smooth Animations**: Powered by Framer Motion

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS |
| **Animations** | Framer Motion |
| **AI - Text Generation** | OpenAI GPT-3.5/4 |
| **AI - Image Generation** | OpenAI DALL-E 3 |
| **AI - Text-to-Speech** | ElevenLabs API |
| **PDF Generation** | jsPDF + html2canvas |
| **Icons** | Lucide React |
| **Deployment** | Vercel |

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ installed
- OpenAI API key
- ElevenLabs API key

### Step 1: Clone/Extract the Project

```bash
# Extract the zip file or clone the repository
cd ai-fitness-coach
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Set Up Environment Variables

Create a `.env.local` file in the root directory:

```env
# OpenAI API Key (Required)
OPENAI_API_KEY=sk-proj-your-openai-api-key-here

# ElevenLabs API Key (Required for TTS)
ELEVENLABS_API_KEY=your-elevenlabs-api-key-here

# Next.js Base URL (Optional)
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

#### Getting API Keys:

**OpenAI API Key:**
1. Go to [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Sign up/login to your account
3. Click "Create new secret key"
4. Copy and paste into `.env.local`

**ElevenLabs API Key:**
1. Go to [https://elevenlabs.io](https://elevenlabs.io)
2. Sign up for a free account
3. Navigate to Profile → API Keys
4. Copy your API key and paste into `.env.local`

### Step 4: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Add environment variables:
   - `OPENAI_API_KEY`
   - `ELEVENLABS_API_KEY`
6. Click "Deploy"

Your app will be live in minutes!

## 📖 Usage Guide

### 1. Fill Out Your Profile
- Enter your personal information (name, age, gender)
- Provide your measurements (height, weight)
- Select your fitness goal and current fitness level
- Choose workout location and dietary preferences
- Optionally add medical history or stress level

### 2. Generate Your Plan
- Click "Generate My Fitness Plan"
- Wait 10-20 seconds for AI to create your personalized plan

### 3. View Your Plan
- Switch between "Workout Plan" and "Diet Plan" tabs
- Review your 7-day workout schedule
- Check your daily meal breakdown

### 4. Interact with Features
- **Export PDF**: Download your plan for offline access
- **Read Plan**: Click to hear your workout or diet plan read aloud
- **View Images**: Click any exercise or meal to generate an AI image
- **Regenerate**: Create a new plan with different parameters

### 5. Save & Return
- Your plan is automatically saved to browser storage
- Return anytime to view your saved plan
- Regenerate when you need a new plan

## 🎨 Features Breakdown

### AI Workout Plan Generation
- Dynamically creates 7-day workout routines
- Exercises tailored to fitness level and location
- Includes sets, reps, rest times, and form cues
- Adapts to user goals (strength, endurance, weight loss, etc.)

### AI Diet Plan Generation
- Personalized meal plans based on dietary preferences
- Calorie estimates for each meal
- Balanced nutrition aligned with fitness goals
- Supports vegetarian, vegan, keto, and non-veg diets

### Voice Narration (TTS)
- Natural-sounding AI voice using ElevenLabs
- Separate audio for workout and diet plans
- In-app audio player with play/pause controls

### AI Image Generation
- Click-to-generate images for exercises and meals
- Powered by OpenAI's DALL-E 3
- High-quality, contextual visuals
- Loading states and error handling

### PDF Export
- Professional PDF layout
- Includes complete workout and diet plan
- AI tips and motivation section
- Download with one click

### Dark Mode
- System-wide theme toggle
- Persistent preference saved to local storage
- Smooth transitions between themes
- Optimized for both light and dark environments

## 📁 Project Structure

```
ai-fitness-coach/
├── app/
│   ├── api/
│   │   ├── generate-plan/
│   │   │   └── route.ts          # Main plan generation endpoint
│   │   ├── generate-image/
│   │   │   └── route.ts          # DALL-E image generation
│   │   └── text-to-speech/
│   │       └── route.ts          # ElevenLabs TTS
│   ├── globals.css               # Global styles & theme variables
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main page
├── components/
│   ├── FitnessForm.tsx          # User input form
│   ├── PlanDisplay.tsx          # Plan viewer with tabs
│   ├── ImageModal.tsx           # AI image popup
│   ├── AudioPlayer.tsx          # TTS audio player
│   └── MotivationQuote.tsx      # Daily motivation
├── lib/
│   └── utils.ts                 # Utility functions
├── public/                       # Static assets
├── .env.local                   # Environment variables (create this)
├── .env.example                 # Example env file
├── next.config.js               # Next.js configuration
├── tailwind.config.ts           # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Dependencies

```

## 🔧 Configuration

### Customizing AI Models

Edit `app/api/generate-plan/route.ts`:

```typescript
// Change GPT model
model: "gpt-4"  // or "gpt-3.5-turbo"

// Adjust creativity
temperature: 0.7  // 0.0 = deterministic, 1.0 = creative
```

### Customizing Image Generation

Edit `app/api/generate-image/route.ts`:

```typescript
// Change image size
size: "1024x1024"  // or "512x512", "1792x1024"

// Change quality
quality: "hd"  // or "standard"
```

### Customizing Voice

Edit `app/api/text-to-speech/route.ts`:

```typescript
// Change voice ID (see ElevenLabs dashboard)
const voiceId = "21m00Tcm4TlvDq8ikWAM"

// Adjust voice settings
voice_settings: {
  stability: 0.5,        // 0.0-1.0
  similarity_boost: 0.5  // 0.0-1.0
}
```

## 💡 Tips for Best Results

1. **Be Specific**: Provide detailed medical history for safer workout plans
2. **Realistic Goals**: Choose appropriate fitness level for sustainable progress
3. **Internet Connection**: Features require active internet for AI generation
4. **API Limits**: Free tier API keys have usage limits - monitor your usage
5. **Local Storage**: Clear browser data will remove saved plans

## 🐛 Troubleshooting

### "Failed to generate plan"
- Check that API keys are correctly set in `.env.local`
- Verify OpenAI API key has available credits
- Check browser console for detailed error messages

### "Failed to generate image"
- Ensure DALL-E 3 is available in your OpenAI account
- Check API usage limits
- Try with different exercises/meals

### "Failed to generate audio"
- Verify ElevenLabs API key is valid
- Check if you have remaining character quota
- Ensure voice ID is correct

### Dark mode not persisting
- Check if browser allows localStorage
- Clear browser cache and try again

## 📝 Future Enhancements

- [ ] User accounts with database storage
- [ ] Progress tracking and analytics
- [ ] Social sharing features
- [ ] Mobile app version
- [ ] Integration with fitness wearables
- [ ] Multi-language support
- [ ] Video demonstrations for exercises
- [ ] Community features and challenges

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- **OpenAI** for GPT and DALL-E APIs
- **ElevenLabs** for text-to-speech technology
- **Vercel** for hosting and deployment
- **Next.js** team for the amazing framework

## 📧 Support

For issues and questions:
- Check existing GitHub issues
- Review troubleshooting section
- Check API provider documentation

---

**Built with ❤️ using Next.js, OpenAI, and ElevenLabs**

*Time to get fit! 💪*
