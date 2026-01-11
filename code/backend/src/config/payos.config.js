import PayOSPkg from '@payos/node'; // Default import
import * as PayOSNamespace from '@payos/node'; // Namespace import
import dotenv from 'dotenv';
dotenv.config();

let PayOS;

console.log("DEBUG: PayOSPkg default:", PayOSPkg);
console.log("DEBUG: PayOSNamespace:", PayOSNamespace);

// Strategy: Find the class constructor
if (typeof PayOSPkg === 'function') {
    PayOS = PayOSPkg;
} else if (PayOSPkg && typeof PayOSPkg.PayOS === 'function') {
    PayOS = PayOSPkg.PayOS;
} else if (PayOSNamespace && typeof PayOSNamespace.PayOS === 'function') {
    PayOS = PayOSNamespace.PayOS;
} else if (PayOSNamespace && typeof PayOSNamespace.default === 'function') {
    PayOS = PayOSNamespace.default;
}

if (!PayOS) {
    console.error("CRITICAL: Use of PayOS failed. Could not find Constructor.");
    // Fallback hoping global scope or something weird? No.
}

console.log("DEBUG: Selected PayOS Constructor:", PayOS);

const payos = new PayOS(
    process.env.PAYOS_CLIENT_ID,
    process.env.PAYOS_API_KEY,
    process.env.PAYOS_CHECKSUM_KEY
);

console.log("DEBUG: payos instance methods:", Object.getOwnPropertyNames(Object.getPrototypeOf(payos)));

export default payos;
