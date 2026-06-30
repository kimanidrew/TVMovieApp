const https = require('https');
https.get('https://movie-app-2j9g.vercel.app/api/videos/getAllVideos', res => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    try {
      const videos = JSON.parse(data);
      console.log('count', videos.length);
      videos.forEach(v => {
        console.log('---');
        console.log('id:', v.id);
        console.log('title:', v.title);
        console.log('videoUrl:', v.videoUrl);
        console.log('hlsManifestUrl:', v.hlsManifestUrl);
        console.log('thumbnailUrl:', v.thumbnailUrl);
      });
    } catch (e) {
      console.error('parse error', e.message);
    }
  });
}).on('error', e => console.error('request error', e.message));
