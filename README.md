# AI Customer Support Chatbot & Analytics

A premium, full-stack AI Customer Support Chatbot system with a built-in Analytics Dashboard. Powered by Ollama (Mistral) for intelligent responses and automated sentiment/intent classification.

![System Showcase](https://raw.githubusercontent.com/Aditya79813/AI-Customer-Support-Chatbot-Analytics/main/client/public/vite.svg) *Replace with a real screenshot if available*

## 🚀 Features

- **Premium UI/UX**: Modern glassmorphism design with `framer-motion` animations.
- **AI Chatbot**: Intelligent automated customer support using Ollama's Mistral model.
- **Analytics Dashboard**: Real-time visualization of:
  - **Most Common Issues**: Automated intent classification (Technical Support, Billing, etc.)
  - **Customer Sentiment**: Automated sentiment analysis (Positive, Neutral, Negative).
- **Auto-Logging**: All interactions are logged locally using `lowdb` for persistence.
- **Micro-animations**: Responsive UI with interactive elements.

## 🛠️ Tech Stack

- **Frontend**: React, Vite, Framer Motion, Recharts, Axios, Lucide React.
- **Backend**: Node.js, Express, Ollama, Lowdb, Morgan.
- **AI Engine**: Ollama (Mistral model).

## 📦 Installation & Setup

### Prerequisites

- [Node.js](https://nodejs.org/) (v16+)
- [Ollama](https://ollama.com/) installed and running.
- Pull the Mistral model:
  ```bash
  ollama pull mistral
  ```

### 1. Clone the Repository
```bash
git clone https://github.com/Aditya79813/AI-Customer-Support-Chatbot-Analytics.git
cd AI-Customer-Support-Chatbot-Analytics
```

### 2. Setup Backend
```bash
cd server
npm install
node index.js
```
*Server will run on http://localhost:5000*

### 3. Setup Frontend
```bash
cd ../client
npm install
npm run dev
```
*Frontend will run on http://localhost:5173*

## 📊 Analytics Schema

The system automatically categorizes every query into:
- **Intents**: Product Inquiry, Technical Support, Billing/Payment, General Info, Complaint, Praise.
- **Sentiments**: Positive, Neutral, Negative.

## 📝 License

MIT
