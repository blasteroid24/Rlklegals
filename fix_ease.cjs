const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');
code = code.replace(/ease: \[0.22, 1, 0.36, 1\]/g, 'ease: "easeOut" as const');
code = code.replace(/, useRef/g, '');
fs.writeFileSync('src/App.tsx', code);
console.log("Replaced successfully!");
