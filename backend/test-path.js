const path = require('path');
const fs = require('fs');

console.log('Current directory:', __dirname);
console.log('Parent directory:', path.dirname(__dirname));
console.log('Uploads path:', path.join(__dirname, '..', 'uploads'));

// Check if uploads folder exists
const uploadsPath = path.join(__dirname, '..', 'uploads');
console.log('Uploads folder exists:', fs.existsSync(uploadsPath));

// List files in uploads folder
if (fs.existsSync(uploadsPath)) {
  const files = fs.readdirSync(uploadsPath);
  console.log('Files in uploads folder:', files);
  
  // Test with a specific filename
  const testFile = 'file-1755974193222-264520567.pdf';
  const testPath = path.join(uploadsPath, testFile);
  console.log('Test file path:', testPath);
  console.log('Test file exists:', fs.existsSync(testPath));
}
