// Shrink oversized runtime PNGs (logos, balloons, islands) that gate room loading.
// Resizes to sane display dimensions + recompresses. Originals backed up to
// .texture_hires_backup/ (outside public/, so they never deploy). Re-runnable.
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const A = path.join(ROOT, 'public', 'textures', 'about');
const G = path.join(ROOT, 'public', 'textures', 'gallery');
const BK = path.join(ROOT, '.texture_hires_backup');
fs.mkdirSync(path.join(BK, 'about'), { recursive: true });
fs.mkdirSync(path.join(BK, 'gallery'), { recursive: true });

async function opt(dir, sub, file, maxDim) {
    const src = path.join(dir, file);
    if (!fs.existsSync(src)) return;
    const bak = path.join(BK, sub, file);
    if (!fs.existsSync(bak)) fs.copyFileSync(src, bak); // back up the hi-res original once
    const buf = await sharp(bak)
        .resize({ width: maxDim, height: maxDim, fit: 'inside', withoutEnlargement: true })
        .png({ palette: true, quality: 90, effort: 9, compressionLevel: 9 })
        .toBuffer();
    fs.writeFileSync(src, buf);
    const o = fs.statSync(bak).size, n = buf.length;
    console.log(file.padEnd(16), (o / 1024 | 0) + 'KB -> ' + (n / 1024 | 0) + 'KB');
}

(async () => {
    // Gallery tech-stack logos — tiny on screen, 256px is plenty
    const logos = [];
    for (let i = 1; i <= 11; i++) { logos.push(i + '.png'); logos.push('1.' + i + '.png'); }
    for (const f of logos) await opt(G, 'gallery', f, 256);

    // About skill balloons — modest on screen, 440px plenty
    const balloons = ['pythonbalon.png', 'hell1.png'];
    for (let i = 2; i <= 8; i++) balloons.push(i + '.png');
    for (let i = 1; i <= 9; i++) balloons.push('1.' + i + '.png');
    for (const f of balloons) await opt(A, 'about', f, 440);

    // Journey islands — medium, 1100px wide plenty
    for (const f of ['internshipwyspa.png', 'UG.png']) await opt(A, 'about', f, 1100);
})();
