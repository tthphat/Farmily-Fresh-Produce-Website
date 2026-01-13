
import dotenv from 'dotenv';
dotenv.config();

// Direct import check to avoid config file potential issues
import { PayOS } from '@payos/node';

try {
    const payos = new PayOS(
        process.env.PAYOS_CLIENT_ID || 'client',
        process.env.PAYOS_API_KEY || 'api',
        process.env.PAYOS_CHECKSUM_KEY || 'checksum'
    );

    console.log("PayOS Instance:", payos);
    console.log("Prototype Methods:", Object.getOwnPropertyNames(Object.getPrototypeOf(payos)));
} catch (e) {
    console.error("Instantiation Error:", e);
}
