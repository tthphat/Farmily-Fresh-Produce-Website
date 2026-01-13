
import { createRequire } from 'module';
import fs from 'fs';

const require = createRequire(import.meta.url);
const PayOSPkg = require('@payos/node');

const output = [];
output.push(`Pkg: ${JSON.stringify(PayOSPkg, null, 2)}`);

const PayOS = PayOSPkg.PayOS || PayOSPkg;
output.push(`Class: ${PayOS}`);

try {
    const payos = new PayOS('client', 'api', 'checksum');
    output.push(`Instance keys: ${JSON.stringify(Object.keys(payos))}`);
    output.push(`Instance proto keys: ${JSON.stringify(Object.getOwnPropertyNames(Object.getPrototypeOf(payos)))}`);
} catch (e) {
    output.push(`Instantiation Error: ${e.message}`);
}

fs.writeFileSync('payos_structure.txt', output.join('\n'));
console.log("Debug info written to payos_structure.txt");
