const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const morgan = require('morgan');
const ollama = require('ollama').default;
const { logQuery, getAnalytics } = require('./logger');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(morgan('dev'));

const SYSTEM_PROMPT = `You are a helpful customer support assistant for "GigaTech Solutions". 
Provide concise, professional, and friendly answers to customer FAQs.
If you don't know the answer, politely suggest they contact human support at support@gigatech.com.`;

const ANALYTICS_PROMPT = `Analyze the following customer query and return only a JSON object with two fields: "intent" and "sentiment".
Intent should be one of: "Product Inquiry", "Technical Support", "Billing/Payment", "General Info", "Complaint", "Praise".
Sentiment should be one of: "Positive", "Neutral", "Negative".

Query: `;

app.post('/api/chat', async (req, res) => {
    const { message } = req.body;

    if (!message) {
        return res.status(400).json({ error: 'Message is required' });
    }

    try {
        // 1. Get Chat Response
        const chatResponse = await ollama.chat({
            model: 'mistral',
            messages: [
                { role: 'system', content: SYSTEM_PROMPT },
                { role: 'user', content: message }
            ],
        });

        const aiMessage = chatResponse.message.content;

        // 2. Perform Analytics (Background or Sequential)
        const analyticsResponse = await ollama.chat({
            model: 'mistral',
            messages: [
                { role: 'user', content: ANALYTICS_PROMPT + message }
            ],
            format: 'json'
        });

        let analytics = { intent: 'General Info', sentiment: 'Neutral' };
        try {
            analytics = JSON.parse(analyticsResponse.message.content);
        } catch (e) {
            console.error('Failed to parse analytics JSON:', e);
        }

        // 3. Log the interaction
        logQuery(message, aiMessage, analytics.intent, analytics.sentiment);

        res.json({ reply: aiMessage });
    } catch (error) {
        console.error('Ollama Error:', error);
        res.status(500).json({ error: 'Failed to connect to AI engine. Make sure Ollama is running.' });
    }
});

app.get('/api/analytics', (req, res) => {
    try {
        const analyticsData = getAnalytics();
        res.json(analyticsData);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch analytics data' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
