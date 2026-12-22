const sessions = new Map();

const saveSession = (sessionId, aesKey) => {

    sessions.set(sessionId, {
        aesKey,
        expiresAt: Date.now() + 10 * 60 * 1000
    });

};

const getSessionKey = (sessionId) => {

    const session = sessions.get(sessionId);

    if (!session) {
        return null;
    }

    if (Date.now() > session.expiresAt) {

        sessions.delete(sessionId);

        return null;
    }

    return session.aesKey;
};

module.exports = {saveSession, getSessionKey};