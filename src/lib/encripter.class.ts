import * as crypto from "node:crypto";
import { createHmac } from "node:crypto";

export class Encrypter {

    private static SECRET_KEY: string = crypto.createHash('sha256').update(String(process.env.SECRET_KEY)).digest('base64').substring(0, 32);
    
    static encrypt = (text: string): string => {
        const iv = crypto.randomBytes(16);
        const cipher = crypto.createCipheriv('aes-256-cbc', Buffer.from(Encrypter.SECRET_KEY), iv);
        const encrypted = Buffer.concat([cipher.update(text, 'utf8'), cipher.final()]);

        return iv.toString('hex') + ':' + encrypted.toString('hex');
    }

    static decrypt = (encruptedText: string): string => {
        const textParts = encruptedText.split(':');
        const iv = Buffer.from(textParts.shift()!, 'hex');
        const encryptedText = Buffer.from(textParts.join(':'), 'hex');
        const decipher = crypto.createDecipheriv('aes-256-cbc', Buffer.from(Encrypter.SECRET_KEY), iv);
        const decrypted = Buffer.concat([decipher.update(encryptedText), decipher.final()]);

        return decrypted.toString('utf8');
    }

    static generateHash(cardNumber: string): string {
        const normalizedNumber = cardNumber.replace(/\D/g, '');

        return createHmac('sha256',process.env.CARD_HASH_SECRET ?? "")
                .update(normalizedNumber)
                .digest('hex');
    }

}