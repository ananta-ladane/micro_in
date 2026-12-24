
const { getSessionKey } = require("../utils/sessionstore");
const decryptData = require("../utils/decryptData");

const e2eemiddleware = (req, res, next) => {
    try {
        const sessionId = req.headers["x-session-id"];
        const { iv, authTag, ciphertext } = req.body;

        if (!sessionId || !iv || !authTag || !ciphertext) {
            return res.status(400).json({
                message: "Encrypted payload is incomplete"
            });
        }

        const aesKey = getSessionKey(sessionId);

        if (!aesKey) {
            return res.status(401).json({
                message: "Invalid or expired session"
            });
        }

        const decryptedData = decryptData(
            { iv, authTag, ciphertext },
            aesKey
        );

        req.decryptedData = decryptedData;

        next();

    } catch (error) {
        console.error("Decryption failed:", error.message);

        return res.status(400).json({
            message: "Unable to decrypt request"
        });
    }
};

module.exports = e2eemiddleware;
