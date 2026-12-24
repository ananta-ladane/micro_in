

const crypto = require("crypto");

const key = Buffer.from(process.env.PII_ENCRYPTION_KEY, "hex");

function encryptPII(value) {

    if (!value) return value;

    const iv = crypto.randomBytes(12);

    const cipher = crypto.createCipheriv(
        "aes-256-gcm",
        key,
        iv
    );

    const encrypted = Buffer.concat([
        cipher.update(String(value), "utf8"),
        cipher.final()
    ]);

    return {
        iv: iv.toString("base64"),
        ciphertext: encrypted.toString("base64"),
        authTag: cipher.getAuthTag().toString("base64")
    };
}

function decryptPII(data) {

    const decipher = crypto.createDecipheriv(
        "aes-256-gcm",
        key,
        Buffer.from(data.iv, "base64")
    );

    decipher.setAuthTag(
        Buffer.from(data.authTag, "base64")
    );

    const decrypted = Buffer.concat([
        decipher.update(
            Buffer.from(data.ciphertext, "base64")
        ),
        decipher.final()
    ]);

    return decrypted.toString("utf8");
}

module.exports = { encryptPII, decryptPII };
