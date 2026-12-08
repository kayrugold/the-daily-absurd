import { google } from 'googleapis';
import fs from 'fs';
import path from 'path';

async function main() {
  const oauth2 = new google.auth.OAuth2(
    process.env.YOUTUBE_CLIENT_ID,
    process.env.YOUTUBE_CLIENT_SECRET,
    'https://developers.google.com/oauthplayground'
  );
  oauth2.setCredentials({ refresh_token: process.env.YOUTUBE_REFRESH_TOKEN });
  const youtube = google.youtube({ version: 'v3', auth: oauth2 });

  const base = 'public/assets/aistudio';
  if (!fs.existsSync(base)) {
    console.log('No videos folder yet, skipping upload');
    return;
  }
  const issues = fs.readdirSync(base).filter(f => f.startsWith('issue-')).sort();
  if (issues.length === 0) {
    console.log('No issues to upload, skipping');
    return;
  }
  const latest = issues[issues.length - 1];
  const folder = path.join(base, latest);
  const videos = fs.readdirSync(folder).filter(f => f.endsWith('.mp4'));
  console.log(`Uploading ${videos.length} videos from ${latest}`);

  for (const file of videos) {
    const res = await youtube.videos.insert({
      part: ['snippet', 'status'],
      requestBody: {
        snippet: {
          title: `The Daily Absurd - ${latest} - ${file}`,
          description: 'Fictional satire. All stories are fictional demonstrations, not news reports. https://the-daily-absurd.pages.dev/',
          categoryId: '23',
          tags: ['satire', 'comedy', 'thedailyabsurd']
        },
        status: { privacyStatus: 'public', madeForKids: false }
      },
      media: { body: fs.createReadStream(path.join(folder, file)) }
    });
    console.log(`Uploaded ${file} -> https://youtu.be/${res.data.id}`);
  }
}
main().catch(e => { console.error(e); process.exit(1); });
