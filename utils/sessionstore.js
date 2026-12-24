const sessions = new Map();

function saveSession(sessionId, aesKey) {

    sessions.set(sessionId, {
        aesKey,
        expiresAt: Date.now() + 30 * 60 * 1000
    });
}

function getSessionKey(sessionId) {

    const session = sessions.get(sessionId);

    if (!session) {
        throw new Error("Invalid session");
    }

    if (Date.now() > session.expiresAt) {
        sessions.delete(sessionId);
        throw new Error("Session expired");
    }

    return session.aesKey;
}

function deleteSession(sessionId) {
    sessions.delete(sessionId);
}

module.exports = {
    saveSession,
    getSessionKey,
    deleteSession
};