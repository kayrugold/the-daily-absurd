# YouTube Setup - The Daily Absurd @the-daily-absurd-b7i
1. console.cloud.google.com -> New project daily-absurd-uploader
2. Library -> YouTube Data API v3 -> Enable
3. Credentials -> OAuth client ID -> Web -> Redirect URI: https://developers.google.com/oauthplayground
4. oauthplayground -> Settings -> Use your own OAuth credentials -> paste Client ID/Secret
5. Select scope: https://www.googleapis.com/auth/youtube.upload -> Authorize -> login as channel owner
6. Exchange authorization code for tokens -> copy Refresh Token
7. GitHub repo kayrugold/the-daily-absurd -> Settings -> Secrets -> Actions -> Add:
   YOUTUBE_CLIENT_ID, YOUTUBE_CLIENT_SECRET, YOUTUBE_REFRESH_TOKEN, AI_API_KEY
NEVER paste secrets in chat. They live only in GitHub Secrets.
