# Eventide Hub

Welcome to Eventide Hub, a modern, full-stack platform for discovering, registering for, and managing events. This application provides a seamless "Event Discovery Experience" powered by Next.js, and features AI-powered event suggestions to personalize your journey.

## ✨ Features

- **Secure User Authentication**: Safe registration and login for a personalized experience.
- **Dynamic Event Discovery**: Browse a large collection of events with powerful search and filtering capabilities (by category, location, and date).
- **Detailed Event Views**: Get all the information you need about an event on a clean, dedicated page.
- **Seamless Event Registration**: Register for events with a single click and manage your attendance.
- **Personalized User Dashboard**: View your upcoming and past events in one place.
- **AI-Powered Suggestions**: Discover new events you'll love with intelligent recommendations based on your preferences and activity.

## 🚀 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (with App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [shadcn/ui](https://ui.shadcn.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **AI**: [Google's Genkit](https://firebase.google.com/docs/genkit)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Form Management**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)

## Project Structure

This project uses the Next.js App Router, which promotes a server-centric architecture with clear data fetching and rendering patterns.

```
src/
├── ai/                  # Pre-configured Genkit AI flows
├── app/                 # Application routes and pages
│   ├── (auth)/          # Authentication-related routes (Login, Register)
│   ├── dashboard/       # User's personal dashboard
│   ├── events/          # Event discovery and details pages
│   ├── globals.css      # Global styles and theme variables
│   ├── layout.tsx       # Root layout for the application
│   └── page.tsx         # Landing/Home page
├── components/          # Reusable React components
│   ├── auth/            # Authentication-related components
│   ├── common/          # Shared components (Header, Footer)
│   ├── events/          # Event-specific components (cards, filters)
│   └── ui/              # shadcn/ui components
├── context/             # React context providers (e.g., Auth)
├── lib/                 # Utility functions, mock data, and server actions
└── ...
```

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

- Node.js (v18 or newer)
- npm, yarn, or pnpm

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/your-username/eventide-hub.git
    cd eventide-hub
    ```

2.  **Install dependencies:**
    ```sh
    npm install
    ```

3.  **Set up environment variables:**

    Create a `.env.local` file in the root of your project and add any necessary environment variables (e.g., for AI services).

    ```
    GOOGLE_API_KEY=your_google_api_key_here
    ```

4.  **Run the development server:**
    ```sh
    npm run dev
    ```

    Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.
