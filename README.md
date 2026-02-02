# PDF Analysis Assistant

A powerful web application that allows you to upload multiple PDFs of any size and ask questions about their content using AI.

## Features

- 📄 Upload multiple PDF documents (any size)
- 🔍 Deep content analysis and extraction
- 💬 Interactive chat interface to ask questions
- 🤖 AI-powered responses using Claude
- 📊 Beautiful, responsive UI

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
Create a `.env.local` file with:
```
ANTHROPIC_API_KEY=your_api_key_here
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Deployment

Before deploying to Vercel, make sure to set the `ANTHROPIC_API_KEY` environment variable in your Vercel project settings.

Deploy using:
```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-71dd3ab2
```

## Usage

1. Upload one or more PDF files by dragging and dropping or clicking the upload area
2. Wait for the PDFs to be processed
3. Start asking questions about the content in the chat interface
4. The AI assistant will provide detailed answers based on the uploaded documents

## Technologies

- Next.js 14 (App Router)
- React
- TypeScript
- Tailwind CSS
- Anthropic Claude API
- pdf-parse
- Vercel
