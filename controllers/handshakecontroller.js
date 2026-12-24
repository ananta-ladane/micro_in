const crypto = require("crypto");

const { generateECDHKeys, calculateSharedSecret } = require("../utils/keyexchnage.js");

const { deriveAESKey } = require("../utils/encryption");

const { saveSession } = require("../utils/sessionstore");

exports.handshake = async (req, res) => {

    try {

        const { clientPublicKey } = req.body;

        if (!clientPublicKey) {
            return res.status(400).json({
                message: "Client public key required"
            });
        }



        const { privateKey, publicKey } = generateECDHKeys();

        // Step 2: Calculate shared secret

        const sharedSecret = calculateSharedSecret(
            privateKey,
            clientPublicKey
        );

        // Step 3: Generate salt

        const salt = crypto.randomBytes(32);

        // Step 4: Derive AES session key

        const aesKey = deriveAESKey(sharedSecret, salt);

        // Step 5: Generate session ID

        const sessionId = crypto.randomUUID();

        // Step 6: Save session

        saveSession(sessionId, aesKey);

        // Step 7: Send handshake response

        return res.status(200).json({

            message: "ECDH handshake successful",

            sessionId,

            serverPublicKey: publicKey,

            salt: salt.toString("base64")

        });

    } catch (error) {

        console.error("Handshake error:", error);

        return res.status(400).json({
            message: "Handshake failed"
        });
    }
};

