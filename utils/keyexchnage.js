
const crypto = require("crypto");

// Generate ECDH P-256 key pair
function generateECDHKeys() {
    const ecdh = crypto.createECDH("prime256v1");

    ecdh.generateKeys();

    return {
        privateKey: ecdh.getPrivateKey("base64"),
        publicKey: ecdh.getPublicKey("base64")
    };
}

// Calculate shared secret
function calculateSharedSecret(privateKey, clientPublicKey) {
    try {
        const ecdh = crypto.createECDH("prime256v1");

        ecdh.setPrivateKey(
            Buffer.from(privateKey, "base64")
        );

        const publicKeyBuffer = Buffer.from(
            clientPublicKey,
            "base64"
        );

        console.log("Client public key length:", publicKeyBuffer.length);
        console.log("Client public key first byte:", publicKeyBuffer[0]?.toString(16));
        console.log("Client public key:", clientPublicKey);

        if (
            publicKeyBuffer.length !== 65 ||
            publicKeyBuffer[0] !== 0x04
        ) {
            throw new Error(
                `Invalid client public key format. Length: ${publicKeyBuffer.length}, First byte: ${publicKeyBuffer[0]?.toString(16)}`
            );
        }


        return ecdh.computeSecret(publicKeyBuffer);

    } catch (error) {
        throw error;
    }
}

module.exports = {
    generateECDHKeys,
    calculateSharedSecret
};
