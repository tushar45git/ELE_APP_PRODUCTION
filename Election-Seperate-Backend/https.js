// https.js
const https = require('https');
const path = require('path');
const fs = require('fs');
const app = require('./appbkp');   // ✅ Import from appbkp.js

// SSL certificate paths
const key_path = path.join(__dirname, "../Cert/vmukti.key");
const cert_path = path.join(__dirname, "../Cert/vmukti.pem");

// Read certs
const privateKey = fs.readFileSync(key_path, 'utf8');
const certificate = fs.readFileSync(cert_path, 'utf8');
const credentials = { key: privateKey, cert: certificate };

// Create HTTPS server
const httpsServer = https.createServer(credentials, app);
const port = process.env.PORT || 5000;

httpsServer.listen(port, () => {
    console.log(`✅ Secure server running on https://localhost:${port}`);
});

