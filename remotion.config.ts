import {Config} from '@remotion/cli/config';
import path from 'path';
import fs from 'fs';
// Headless CI has no GPU: force SwiftShader software WebGL even when CLI passes --gl=angle
Config.setChromiumFlags({'use-angle': 'swiftshader', 'enable-unsafe-swiftshader': true, 'disable-dev-shm-usage': true, 'js-flags': '--max-old-space-size=8192'});
// @story = src/videos/<active video>.
// The GitHub Actions workflow (.github/workflows/render.yml) is hardcoded to
// VIDEO=udin and cannot be edited by Muse (no workflows permission), so the
// video that actually renders is chosen by active-video.json in this folder.
// To render another video: set {"video": "<id>"} there AND replace
// public/udin/voice.mp3.b64 with that video's voice (the workflow decodes
// that exact path to public/udin/voice.mp3, which every video's AUDIO.voice
// points at). One small commit then triggers the render.
// Local override: VIDEO_FORCE=<id> wins over active-video.json.
const activeVideo = (): string => {
  if (process.env.VIDEO_FORCE) return process.env.VIDEO_FORCE;
  try {
    const raw = fs.readFileSync(path.resolve(process.cwd(), 'active-video.json'), 'utf8');
    const v = JSON.parse(raw)?.video;
    if (typeof v === 'string' && /^[a-z0-9_-]+$/.test(v)) return v;
  } catch { /* fall through to env/default */ }
  return process.env.VIDEO || '01_example';
};
Config.overrideWebpackConfig((c) => {
  const v = activeVideo();
  return {...c, resolve: {...c.resolve, alias: {...(c.resolve?.alias ?? {}), '@story': path.resolve(process.cwd(), 'src/videos', v)}}};
});
