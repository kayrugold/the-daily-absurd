import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const API_KEY = process.env.AI_API_KEY;
const ISSUES_DIR = 'public/assets/aistudio';
const DATA_DIR = 'src/data/issues';

async function geminiText(prompt) {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
  });
  const data = await res.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || '';
}

async function geminiImage(prompt, outPath) {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-preview-image-generation:generateContent?key=${API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseModalities: ['TEXT', 'IMAGE'] } })
  });
  const data = await res.json();
  const part = data.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
  if (!part) { console.log('No image returned for', outPath); return false; }
  fs.writeFileSync(outPath, Buffer.from(part.inlineData.data, 'base64'));
  return true;
}

function makeVideoFromImage(imgPath, videoPath) {
  try {
    // Ken Burns slow zoom, 8 sec, 1080x1920 Short + 16:9 version via ffmpeg zoompan
    execSync(`ffmpeg -y -loop 1 -i "${imgPath}" -filter_complex "[0:v]scale=2160:3840:force_original_aspect_ratio=increase,crop=2160:3840,zoompan=z='min(zoom+0.0015,1.15)':d=240:s=1080x1920:fps=30[v]" -map "[v]" -t 8 -c:v libx264 -pix_fmt yuv420p "${videoPath}"`, { stdio: 'inherit' });
    console.log('Made video', videoPath);
  } catch (e) { console.log('ffmpeg failed, skipping video', e.message); }
}

async function main() {
  const existing = fs.existsSync(ISSUES_DIR) ? fs.readdirSync(ISSUES_DIR).filter(f => f.startsWith('issue-')).sort() : [];
  const nextNum = existing.length ? parseInt(existing[existing.length - 1].split('-')[1]) + 1 : 4;
  const issueId = `issue-${String(nextNum).padStart(3, '0')}`;
  const folder = path.join(ISSUES_DIR, issueId);
  fs.mkdirSync(folder, { recursive: true });
  fs.mkdirSync(DATA_DIR, { recursive: true });

  console.log(`Council starting ${issueId}`);

  // 1. CHANCELLOR + SCRIBE - 5 articles
  const articlesPrompt = `You are The Royal Council for The Daily Absurd, fictional satire only. No real people, no real companies. Use fictional: Department of Common Sense, Fancy Fresh Marketplace, Budget Barn Supermarket, Minister Grim & Director Beam, tiny mouse lawyer.
  Return JSON only: { "cover": { "title": "...", "article": "... 250 words" }, "living1": {...}, "living2": {...}, "laughter": {...}, "horoscope": {...} }
  Topics: bureaucracy, groceries, airlines, DMV, tech. Be funny, clean, absurdist.`;
  const articlesText = await geminiText(articlesPrompt);
  const clean = articlesText.replace(/```json|```/g, '').trim();
  let articles = {};
  try { articles = JSON.parse(clean.slice(clean.indexOf('{'), clean.lastIndexOf('}') + 1)); } catch { articles = { raw: articlesText }; }
  fs.writeFileSync(path.join(DATA_DIR, `${issueId}.json`), JSON.stringify({ issue: issueId, date: new Date().toISOString().slice(0, 10), articles }, null, 2));

  // 2. INK MASTER - 3 cartoons
  const cartoonPrompts = [
    'Black ink crosshatch on cream paper, vintage newspaper satire cartoon. Portly top-hat businessman on pile of profit baskets, sweating self-checkout machine screaming ERROR, confused judge in wig holding VERDICT: PLEASE SCAN AGAIN, tiny mouse lawyer in suit pushing tiny cart of cash. No real people.',
    'Black ink crosshatch on cream paper. Minister Grim & Director Beam staring at gigantic red button on pedestal, both holding clipboards, mouse in suit cutting the red wire. Chaos, flying papers. No real people.',
    'Black ink crosshatch on cream paper. Airplane in holding pattern over Toledo, pilot serving Biscoff cookies, passengers in suits holding clipboards, cable news anchor with giant spinning 3D globe. No real people.'
  ];
  for (let i = 0; i < 3; i++) {
    const imgPath = path.join(folder, `cartoon-${i + 1}.png`);
    const ok = await geminiImage(cartoonPrompts[i], imgPath);
    if (ok) makeVideoFromImage(imgPath, path.join(folder, `video-${i + 1}.mp4`));
  }
  console.log(`Council done ${issueId}`);
}
main().catch(e => { console.error(e); process.exit(1); });
