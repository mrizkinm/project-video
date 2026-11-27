const { spawnSync } = require('child_process');
const path = require('path');

const ffmpeg = path.join(__dirname, '../node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe');

let totalFrames = 0;
for (let i = 1; i <= 8; i++) {
  const file = path.join(__dirname, `../public/audio/ep9_voiceover/scene${i}.mp3`);
  const res = spawnSync(ffmpeg, ['-i', file], { encoding: 'utf-8' });
  const text = (res.stderr || '') + (res.stdout || '');
  const match = text.match(/Duration: (\d{2}):(\d{2}):(\d{2}\.\d{2})/);
  if (match) {
    const s = parseInt(match[1]) * 3600 + parseInt(match[2]) * 60 + parseFloat(match[3]);
    const exactFrames = Math.ceil(s * 30);
    const recommendedFrames = exactFrames + 15; // +15 frames (0.5s) safety breathing room
    totalFrames += recommendedFrames;
    console.log(`Scene ${i}: ${s.toFixed(2)}s (${exactFrames} frames) -> With +15f buffer: ${recommendedFrames} frames`);
  } else {
    console.log(`Scene ${i}: not found`);
  }
}
console.log(`Total Recommended Duration: ${totalFrames} frames (${(totalFrames / 30).toFixed(2)}s)`);
