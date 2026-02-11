const low = require('lowdb');
const FileSync = require('lowdb/adapters/FileSync');
const adapter = new FileSync('db.json');
const db = low(adapter);

// Set some defaults (required if your JSON file is empty)
db.defaults({ logs: [], statistics: {} }).write();

const logQuery = (query, response, intent, sentiment) => {
  const logEntry = {
    id: Date.now(),
    timestamp: new Date().toISOString(),
    query,
    response,
    intent,
    sentiment
  };

  db.get('logs').push(logEntry).write();
  console.log(`[Log] Query: "${query}" | Intent: ${intent} | Sentiment: ${sentiment}`);
};

const getLogs = () => {
  return db.get('logs').value();
};

const getAnalytics = () => {
  const logs = db.get('logs').value();
  
  const intentCounts = logs.reduce((acc, log) => {
    acc[log.intent] = (acc[log.intent] || 0) + 1;
    return acc;
  }, {});

  const sentimentCounts = logs.reduce((acc, log) => {
    acc[log.sentiment] = (acc[log.sentiment] || 0) + 1;
    return acc;
  }, {});

  return {
    intents: Object.entries(intentCounts).map(([name, value]) => ({ name, value })),
    sentiments: Object.entries(sentimentCounts).map(([name, value]) => ({ name, value })),
    totalQueries: logs.length
  };
};

module.exports = { logQuery, getLogs, getAnalytics };
