const crypto = require("crypto");

// Generate server ECDH key pair
const generateKeyPair = () => {

    const ecdh = crypto.createECDH("prime256v1");

    ecdh.generateKeys();

    return {
        ecdh,
        publicKey: ecdh.getPublicKey("base64")
    };
};

// Derive shared AES key
const deriveAESKey = (ecdh, clientPublicKey, salt) => {

    const sharedSecret = ecdh.computeSecret(
        Buffer.from(clientPublicKey, "base64")
    );

    const aesKey = crypto.hkdfSync(
        "sha256",
        sharedSecret,
        salt,
        Buffer.from("investor-data-encryption-v1"),
        32
    );

    return Buffer.from(aesKey);
};

module.exports = {
    generateKeyPair,
    deriveAESKey
};