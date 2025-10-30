# South Park Episode Generator

A Next.js web application that generates random South Park episodes to watch. Built with React and the [South Park API](https://southparkapi.com/).

## Features

- 🎲 Generate a random South Park episode
- 📺 Display episode details (name, season, episode number, description)
- 👥 Show characters featured in each episode
- 🖼️ Display episode thumbnail
- 🎨 Beautiful pink-themed UI with South Park aesthetic
- 📱 Fully responsive design

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd southpark_generator
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy on Vercel

The easiest way to deploy this app is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com/new)
3. **Important**: Set the Root Directory to `southpark_generator` in Vercel's project settings
4. Vercel will automatically detect Next.js and configure the deployment
5. Click Deploy!

The app will be live at `https://your-app.vercel.app`

**Note**: If you get an error about Next.js not being detected, make sure the Root Directory setting in Vercel project settings matches the folder containing `package.json` (`southpark_generator`).

### Deploy from CLI

Alternatively, you can deploy using the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [South Park API Documentation](https://southparkapi.com/)
- [Vercel Deployment Guide](https://vercel.com/docs)
