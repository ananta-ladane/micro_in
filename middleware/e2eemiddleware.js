const { getSessionKey } = require("../utils/sessionStore");

const decryptData = require("../utils/decryptData");

const e2eemiddleware = (req, res, next) => {

    try {

        const { session_id, iv, authTag, ciphertext} = req.body;

        // Check required fields
        if (!session_id || !iv || !authTag || !ciphertext) {

            return res.status(400).json({
                message: "Encrypted payload is incomplete"
            });

        }

        // Get session AES key
        const aesKey = getSessionKey(session_id);

        if (!aesKey) {

            return res.status(401).json({
                message: "Invalid or expired session"
            });

        }

        // Decrypt request
        const investorData = decryptData(
            { iv, authTag, ciphertext },
            aesKey
        );

        // Pass decrypted data to controller
        req.decryptedData = investorData;

        next();

    } catch (error) {

        console.log("Decryption failed");

        return res.status(400).json({
            message: "Unable to decrypt request"
        });

    }

};

module.exports = e2eemiddleware;