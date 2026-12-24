const crypto = require("crypto");

function deriveAESKey(sharedSecret, salt) {

    const aesKey = crypto.hkdfSync(
        "sha256",
        sharedSecret,
        salt,
        Buffer.from("my-app-e2ee-v1"),
        32
    );

    return Buffer.from(aesKey);
}

function decryptData(encryptedData, aesKey) {

    const iv = Buffer.from(encryptedData.iv, "base64" );

    const ciphertext = Buffer.from( encryptedData.ciphertext,  "base64");

    const authTag = Buffer.from( encryptedData.tag, "base64" );

    if (iv.length !== 12 || authTag.length !== 16) {
        throw new Error("Invalid AES-GCM parameters");
    }

    const decipher = crypto.createDecipheriv(
        "aes-256-gcm",
        aesKey,
        iv
    );

    decipher.setAuthTag(authTag);

    const decrypted = Buffer.concat([
        decipher.update(ciphertext),
        decipher.final()
    ]);

    return JSON.parse(decrypted.toString("utf8"));
}

module.exports = {
    deriveAESKey,
    decryptData
};