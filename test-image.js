const fs = require('fs');

// Test if image files exist and are readable
const imageFiles = [
  'public/images/watch.png',
  'public/images/airpods.png',
  'public/images/headphone.png',
  'public/images/camera.png',
  'public/images/tablet.png',
  'public/images/externelharddrive.png',
  'public/images/mechanicalkeyboard.png',
  'public/images/monitor.png',
  'public/images/graphicstablet.png',
  'public/images/usb-c-hub.png'
];

imageFiles.forEach(file => {
  if (fs.existsSync(file)) {
    const stats = fs.statSync(file);
    console.log(`${file}: EXISTS, Size: ${stats.size} bytes`);
  } else {
    console.log(`${file}: NOT FOUND`);
  }
});