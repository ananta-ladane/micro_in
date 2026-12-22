const crypto = require("crypto");

const { generateKeyPair, deriveAESKey} = require("../utils/keyExchange");

const { saveSession } = require("../utils/sessionStore");


exports.createSession = (req, res) => {

    try {

        const { clientPublicKey } = req.body;

        if (!clientPublicKey) {

            return res.status(400).json({
                message: "Client public key is required"
            });

        }

        // Generate server key pair
        const { ecdh, publicKey } = generateKeyPair();

        // Generate random salt
        const salt = crypto.randomBytes(32);

        // Derive shared AES key
        const aesKey = deriveAESKey(
            ecdh,
            clientPublicKey,
            salt
        );

        // Generate session ID
        const sessionId = crypto.randomUUID();

        // Save temporary key
        saveSession(sessionId, aesKey);

        // Send public information to Python
        return res.status(200).json({

            message: "ECDH handshake successful",

            session_id: sessionId,

            server_public_key: publicKey,

            salt: salt.toString("base64")

        });

    } catch (error) {

        console.log("Handshake error:", error.message);

        return res.status(400).json({
            message: "Handshake failed"
        });

    }

};