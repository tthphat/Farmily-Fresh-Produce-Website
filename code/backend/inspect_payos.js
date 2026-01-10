
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

console.log("--- START INSPECTION ---");
try {
    const Pkg = require('@payos/node');
    console.log("Pkg keys:", Object.keys(Pkg));
    console.log("Pkg type:", typeof Pkg);

    // Try finding the Constructor
    let Constructor = Pkg.PayOS || Pkg.default || Pkg;
    console.log("Constructor found:", !!Constructor);
    console.log("Constructor prototype keys:", Object.getOwnPropertyNames(Constructor.prototype || {}));

    if (typeof Constructor === 'function') {
        const instance = new Constructor('client', 'api', 'checksum');
        console.log("Instance created.");
        console.log("Instance keys:", Object.keys(instance));
        console.log("Instance prototype keys:", Object.getOwnPropertyNames(Object.getPrototypeOf(instance)));

        if (instance.createPaymentLink) {
            console.log("SUCCESS: createPaymentLink exists.");
        } else {
            console.log("FAILURE: createPaymentLink MISSING.");
        }
    } else {
        console.log("Constructor is not a function.");
    }

} catch (e) {
    console.error("Inspection error:", e);
}
console.log("--- END INSPECTION ---");
