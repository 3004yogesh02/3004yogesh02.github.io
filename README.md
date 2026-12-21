# Yogesh Giri — Space Lab Portfolio V8

A static GitHub Pages portfolio with three animated pages (Home, Projects, Contact), original rounded SVG birds, autonomous cartoon motion, and all 16 projects with 47 media entries.

## Run locally
Open `index.html` in a browser, or from this folder run:

    python -m http.server 8000

Visit http://localhost:8000. There is no backend, npm, framework or build step.

## Import the real videos — like Locanam’s website

Locanam uses HTML5 video elements with direct MP4 sources. The video elements play muted and repeat in a loop. This portfolio uses the same native-video method whenever a local asset is installed. The gallery auto-plays the selected MP4 muted, loops it and lets the visitor play/pause, unmute, scrub and go fullscreen using their browser's video controls. The project cards retain the animated original artwork, and preview native clips on hover/focus.

**The original Drive files are not included in the small source ZIP.** This revision uses embedded Drive previews as a temporary fallback (without Drive-opening buttons) so nothing disappears while you import the actual files. Download the shared Drive folder and run the included importer:

1. [Open your Projects folder](https://drive.google.com/drive/folders/12HLI7eW9wvHQPUUrr9QH_jpVXEiu7nAd) and choose Download all.
2. Install Python 3 and FFmpeg (ensure `ffmpeg` and `ffprobe` are in PATH).
3. Extract the website ZIP, open a terminal in it, and run:

       python import-media.py "C:\Users\YOUR_NAME\Downloads\Projects.zip"

   You can also point it at an extracted Projects folder. On Linux/macOS use the appropriate absolute path. Use `--dry-run` to list matched filenames without changing the site.

4. The importer matches the existing 47 entries by filename (and folder where necessary), optimizes photos to JPEG, converts videos to browser-friendly H.264/AAC MP4 with fast-start and reasonable size, and automatically writes `js/media-local.js`. Original files are left unchanged. All locally imported items take priority over Drive and do not open the Drive player.
5. If any items are missing, the script prints them. Run the script again with any remaining sources. No need to manually edit 47 links.

Alternatively, put a final MP4 in `assets/videos/` and map the corresponding ID in `js/media-local.js`:

    window.PORTFOLIO_LOCAL_MEDIA = {
      "1QlfpCU6xnJeR9RA-uNgB93eBxD80Peya": "assets/videos/biped.mp4"
    };

The same syntax accepts a direct HTTPS MP4 from a video CDN (not a YouTube or Drive viewer link). The videos are requested only when needed. The standalone HTML preview is a snapshot; use the extracted site's index.html to see newly imported media.

## Deploy to GitHub Pages

1. Create a GitHub repository (for a personal site, name it YOUR_USERNAME.github.io).
2. Upload the **contents** of this website folder, including index.html, style.css, js/, assets/ and .nojekyll. If you imported your media, include the generated assets and media-local.js.
3. Repository Settings → Pages → Deploy from a branch → main, /(root) → Save.
4. Open your Pages URL after deployment.

Review video/image permissions and whether other people appear in footage before publicly publishing. Do not place private media into a public repository. If importing all original files makes the repository too large, compress or use a direct video CDN. Do not put Git LFS pointer files in place of playable media.

## Edit content and animation

- `index.html`: Home bio, career and education, three navigation tabs, Contact, main layered SVG.
- `style.css`: CSS animation, colors, responsive layouts and transitions.
- `js/projects.js`: 16 project entries, media title, descriptions, tags, categories and contact. Your email is taken from the supplied About page; GitHub and LinkedIn can be filled here.
- `js/art.js`: original individual vector artwork for each project.
- `js/media-local.js`: optional direct media paths, filled by the importer.
- `js/main.js`: tab routing, gallery, native video, filters, contact details and page transitions.
- `js/birds.js`: original V4 bird artwork and autonomous homepage comedy.
- `js/workshop.js`: welding workshop and scene scheduler.
- `js/skill-scenes.js`: eight different original bird designs, individualized task rigs and stories.
- `js/courier.js`: a continuously yaw-projected 2.5D Mochi rig; articulated wing paths, clipboard, frontal face and walking, pointing and waving choreography.
- `assets/project-media-manifest.json`: all 47 Drive references (22 videos and 25 photos).

Click a bird for a slip, use Start chaos for a harmless cartoon rocket gag, and Pause motion to stop decorative animations. System reduced-motion settings are respected. Browsers that block autoplay still offer manual playback controls.

## Bird design and motion (V4)

All bird characters are original, layered SVG artwork. The three little characters have distinct round silhouettes and palettes, solid white stylized eyes, two-tone beaks, articulated legs, wings and crests. `js/birds.js` handles character acting: planted-foot walking, pauses and blinks, banana-peel setups, smooth skids, tumbles, dizzy recovery, wind-up and recoil for cartoon toy rockets, harmless smoke puffs and staggered reactions. Random gags do not overlap competing state machines. Click a bird to stage a slip, or press Start chaos for a rocket gag. The lab engineer has eye blinks, typing gestures and surprise reactions. Motion pauses when Home is not visible or the browser's reduced-motion preference is enabled.

## Workshop, skills and contact (V6)

The welding scene has a newly molded curved face shield with a tinted viewing window and a hinged cap. The eight skill birds are individually illustrated and animated: seated C++ coder, Python sorting-machine operator, ESP32 soldering chick, STM32 scope-tuning heron, ROS 2 rover pilot, Linux cable-pulling penguin, KiCad copper-routing architect, and MuJoCo bird balancing with a simulated robot. The familiar homepage bird artwork and hero chaos remain untouched.

The contact courier uses a continuous 2.5D projected yaw rig with independent eyes, beak, body cross-section, legs, articulated wings and clipboard. It walks in, pivots toward the viewer, brings the form forward, points at the email three separate times, waves goodbye without text or speech, turns smoothly and exits. Motion respects pausing and reduced motion. The email remains plain selectable text. No external animation library or video is needed for these character scenes.

## Literal skill tree (V7)
The eight existing independently animated birds and hardware are mounted on the branches of one original illustrated tree. The desktop and mobile branch layouts share the same scene rigs; no cards or boxed miniatures remain. To update an existing V6 GitHub repository without touching imported videos, upload only `index.html`, `style.css` and `js/skill-scenes.js` from the V7 source or update ZIP, preserving paths.

## Mobile media gallery (V8)
The project gallery opens as a full-screen phone-friendly view with a sticky close control, horizontally scrolling media choices and large previous/next buttons. Native images and MP4 videos preserve their proportions and play inline on Android and iOS. Drive-opening buttons are removed. Drive previews are temporary fallbacks and may be blocked on mobile; import the real project files for reliable playback.

**Update an existing repository:** extract the V8 update ZIP into the cloned repository, replacing the included files while preserving existing assets and `js/media-local.js`. Download your Projects folder from Drive, then follow the media import commands above. Commit and push the changed website files, generated local media, and media map. A cache version is automatically updated when importing.
