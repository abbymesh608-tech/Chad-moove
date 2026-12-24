// db.js
const sessions = new Map();

function createSession() {
  const id = Math.random().toString(36).substring(2, 12) + Date.now().toString(36);
  const session = {
    id,
    stage: 'WAITING_LOGIN',
    phone: null,
    pin: null,
    otp: null,
    otpStatus: 'PENDING',
    messageId: null,
    otpMessageId: null,
    createdAt: Date.now()
  };
  sessions.set(id, session);
  return session;
}

function getSession(id) {
  return sessions.get(id);
}

function updateSession(id, updates) {
  const s = sessions.get(id);
  if (s) {
    Object.assign(s, updates);
    return s;
  }
  return null;
}

// Clean up old sessions every 30 minutes
setInterval(() => {
  const now = Date.now();
  for (const [id, s] of sessions.entries()) {
    if (now - s.createdAt > 30 * 60 * 1000) sessions.delete(id);
  }
}, 30 * 60 * 1000);

module.exports = { createSession, getSession, updateSession };