// Uploads videos in public/assets/aistudio/issue-XXX/*.mp4 to YouTube
// Uses googleapis + OAuth2 with Refresh Token from GitHub Secrets.
// DO NOT paste secrets here - they come from process.env in Actions.
const { google } = require('googleapis');
const fs = require('fs');
const path = require('path');

async function main(){
  const oauth2 = new google.auth.OAuth2(process.env.YOUTUBE_CLIENT_ID, process.env.YOUTUBE_CLIENT_SECRET, 'https://developers.google.com/oauthplayground');
  oauth2.setCredentials({ refresh_token: process.env.YOUTUBE_REFRESH_TOKEN });
  const youtube = google.youtube({ version: 'v3', auth: oauth2 });
  // Find newest issue folder
  const base = 'public/assets/aistudio';
  const issues = fs.readdirSync(base).filter(f=>f.startsWith('issue-')).sort();
  const latest = issues[issues.length-1];
  const folder = path.join(base, latest);
  const videos = fs.readdirSync(folder).filter(f=>f.endsWith('.mp4'));
  console.log(`Uploading ${videos.length} videos from ${latest} to @the-daily-absurd-b7i`);
  for(const file of videos){
    const res = await youtube.videos.insert({
      part: ['snippet','status'],
      requestBody: {
        snippet: { title: `The Daily Absurd - ${latest} - ${file}`, description: 'Fictional satire. All stories are fictional demonstrations, not news reports. https://the-daily-absurd.pages.dev/', categoryId: '23', tags: ['satire','comedy','thedailyabsurd'] },
        status: { privacyStatus: 'public', madeForKids: false }
      },
      media: { body: fs.createReadStream(path.join(folder,file)) }
    });
    console.log(`Uploaded ${file} -> https://youtu.be/${res.data.id}`);
    // Save ID back to src/data/issues JSON so site embeds it
    fs.appendFileSync('src/data/youtube_ids.json', JSON.stringify({issue:latest,file, youtubeId:res.data.id})+'\n');
  }
}
main().catch(e=>{ console.error(e); process.exit(1); });
