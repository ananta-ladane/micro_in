
const crypto = require("crypto");

const decryptData = (encryptedData, aesKey) => {
    const { iv, authTag, ciphertext } = encryptedData;

    const decipher = crypto.createDecipheriv(
        "aes-256-gcm",
        aesKey,
        Buffer.from(iv, "base64")
    );

    decipher.setAuthTag(
        Buffer.from(authTag, "base64")
    );

    let decrypted = decipher.update(
        Buffer.from(ciphertext, "base64")
    );

    decrypted = Buffer.concat([
        decrypted,
        decipher.final()
    ]);

    return JSON.parse(decrypted.toString("utf8"));
};

module.exports = decryptData;
