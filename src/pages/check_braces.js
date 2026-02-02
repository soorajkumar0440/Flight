const fs = require('fs');
const content = fs.readFileSync('e:/E-commerce/ecommerce/src/pages/Home.css', 'utf8');
const opens = (content.match(/{/g) || []).length;
const closes = (content.match(/}/g) || []).length;
console.log(`Open braces: ${opens}, Close braces: ${closes}`);
if (opens !== closes) {
    console.log('Brace mismatch detected!');
}
