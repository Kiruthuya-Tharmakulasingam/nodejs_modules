const crypto = require('crypto');

// 1. Create SHA256 hash
const hash = crypto.createHash('sha256').update('password').digest('hex');
console.log('Hash:', hash);

// 2. Generate random bytes 
crypto.randomBytes(16, (err, buffer) => {
  console.log('Random Bytes:', buffer.toString('hex'));
});

// 3. Create HMAC
const hmac = crypto.createHmac('sha256', 'secret').update('data').digest('hex');
console.log('HMAC:', hmac);

// 4. Generate key pair
crypto.generateKeyPair('rsa', {
  modulusLength: 2048,
}, (err, publicKey, privateKey) => {
  console.log('Public Key:', publicKey.export({ type: 'pkcs1', format: 'pem' }));
});

// 5. Encrypt and decrypt
const algorithm = 'aes-256-cbc';
const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);

const cipher = crypto.createCipheriv(algorithm, key, iv);
let encrypted = cipher.update('Secret Message', 'utf8', 'hex') + cipher.final('hex');
console.log('Encrypted:', encrypted);