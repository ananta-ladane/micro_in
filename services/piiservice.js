
const { encryptPII, decryptPII } = require("../utils/piiencryption");

const PII_FIELDS = [
    "email",
    "phone",
    "pan",
];

function protectPII(data) {
    const protectedData = { ...data };

    for (const field of PII_FIELDS) {
        if (protectedData[field] !== undefined) {
            protectedData[field] = encryptPII(
                protectedData[field]
            );
        }
    }

    return protectedData;
}

function revealPII(data) {
    const result = { ...data };

    for (const field of PII_FIELDS) {
        const value = result[field];

        if (value && value.iv && value.ciphertext) {
            result[field] = decryptPII(value);
        }
    }

    return result;
}

module.exports = { protectPII, revealPII };
