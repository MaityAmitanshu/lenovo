const fs = require('fs');
const path = require('path');

const filesToCopy = ['index.html', 'index.css', 'app.js'];

console.log('Starting build process...');

// Ensure dist directory exists
if (!fs.existsSync('dist')) {
  fs.mkdirSync('dist');
}

// Copy static files
filesToCopy.forEach(file => {
  const srcPath = path.join(__dirname, file);
  const destPath = path.join(__dirname, 'dist', file);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    console.log(`Copied ${file} to dist/`);
  } else {
    console.warn(`Warning: ${file} not found!`);
  }
});

// Copy frames folder recursively
function copyDirectory(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest);
  }
  
  const entries = fs.readdirSync(src, { withFileTypes: true });
  
  for (let entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    
    if (entry.isDirectory()) {
      copyDirectory(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

const framesSrc = path.join(__dirname, 'frames');
const framesDest = path.join(__dirname, 'dist', 'frames');

if (fs.existsSync(framesSrc)) {
  console.log('Copying product frames to dist/frames/ (this may take a few seconds)...');
  copyDirectory(framesSrc, framesDest);
  console.log('Frames copied successfully.');
} else {
  console.error('Error: frames/ directory not found!');
  process.exit(1);
}

console.log('Build completed successfully!');
