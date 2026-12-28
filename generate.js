import crypto from "crypto";

const generate_secret = () => {
    return crypto.randomBytes(32).toString("hex");
};

console.log(generate_secret());