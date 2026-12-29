// Chạy: node test/tranh.js. Mọi tranh khai báo phải có file, mọi file phải được khai báo.
const fs=require('fs'),path=require('path'),A=require('assert'),{CO,MAT}=require('../game/tranh.js');
const co=fs.readdirSync(path.join(__dirname,'../game/tranh')).filter(f=>!f.startsWith('.')).map(f=>f.replace(/\.webp$/,'')).sort();
A.deepEqual([...CO].sort(),co);
for(const k of CO){const m=k.match(/^(\w+)-(chien|thuong-tich|hien-linh|noi-vu)$/);if(m)A(CO.has(m[1]+'-thuong'),k+' cần có dáng thuong')}
for(const k in MAT)A(CO.has(k),k);
console.log('ok');
