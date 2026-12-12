/** The prompt behind the Mac cleaner from video 31: the two original messages plus what we learned while building it. */
export const buildPrompt = `Build me a Mac app called Free Space. It shows what is taking up space on my MacBook and cleans the junk in one click.

Make it an artifact I can install with "Install as app". Use the desktop capability with full access to this computer, so the app reads my real disk. Read the documentation for that capability before you write code, and don't guess the API: the page gets it with claude.use("desktop") and lists "full-access" in its claude-artifacts-manifest tag. Everything stays on my Mac. Build the finished app in one go, without asking me questions first.

STYLE
One dashboard that looks great on video. No sidebar, no treemap, nothing technical. Labels are one to three words, with no full sentences anywhere. Font: Schibsted Grotesk, with very large bold numbers and a small GB next to them. Warm paper background #efeee9, white cards with 26px corners, dark text #1c1a17. Add a dark theme that follows the system. Window 1140 × 800 with a hidden title bar. Cards stack when the window is narrow.

DASHBOARD
Top row, two cards:
1. Junk, the wide one, coral #ff6b42. A huge number like 63 GB, a black "Clean" button with a trash icon, and a pile of balls at the bottom. Each ball is one source of junk: a white or near-black circle with the real app icon, or a short name like npm or pip. Bigger junk, bigger ball. The balls drop in from above with real physics, collide, settle, and hop when I hover over them.
2. Disk. A thick ring chart with free space in the middle and a legend on the right: Files (blue #3d7eff), Developer (amber #eda000), Apps (purple #8a6fe0), Caches (coral), System (warm gray). Hovering over a part shows its size in the middle.
Bottom row, three cards:
3. Big files. The total, and a fan of four tilted previews from my largest videos and photos with the size on each.
4. Unused apps. How many apps I haven't opened for 6 months, with their real icons.
5. Developer. The total and four bars, such as Docker, Simulators, Dependencies and Xcode builds. If this Mac has no developer files, show my biggest folders.

ANIMATIONS
Clean: the trash button sucks in the balls one by one, the button gulps, and the number rolls down to 0. The card then shows "In Trash" with an "Empty" button. After emptying, it turns mint #b4ecc6, says "Freed" with the amount and a checkmark, and the free space on the ring grows.
Pages: a card grows into its own page when I click it and shrinks back when I leave. Respect reduced motion.

PAGES
Junk: two lists, "Safe" (already ticked) and "Your call" (not ticked). Every item has a size, a two or three word reason and a "Show in Finder" button.
Big files: a grid of previews for everything over 200 MB, with filters by type and age.
Apps: unused first, then the rest, with icon, size and last opened date.
Developer: the full list with bars. Disk: folders I can click through.
I can tick files and apps and move them to the Trash.

WHAT COUNTS AS JUNK
Safe, because macOS or the app makes it again: ~/Library/Caches, Cache and Code Cache folders inside ~/Library/Application Support, ~/Library/Logs, Xcode DerivedData, DeviceSupport and XCTestDevices, and the npm, Yarn, Gradle, Cargo, Bun and Go download caches.
Your call: node_modules and Python venv folders, AI models (Hugging Face, Ollama, LM Studio), Final Cut render files, installers and zips in Downloads, Xcode archives, iPhone backups.

SAFETY
- Only move things to the Trash. Never delete directly. Empty the Trash only after I confirm.
- The Clean button touches the Safe list only.
- Skip com.apple.* caches, anything that belongs to Claude, and caches of apps that are open right now.
- Never touch a top-level folder in my home folder, or anything outside my home folder and Applications.
- If something can't be moved, leave it and tell me how many items stayed.

SCANNING
- Start with a "Scan" button, then show live progress with a ring and a Stop button.
- Measure folders with several du processes in parallel, staying on one disk and not following links. Get the free space from df on /System/Volumes/Data.
- macOS may ask for access to Desktop, Documents and Downloads, and du waits for my answer. Show "Click Allow" while it waits, and move on after a few minutes.
- XCTestDevices holds APFS clones, so du counts the same data many times. Don't count more than a delete would really free.
- Get the last opened date from mdls, app icons from each app's .icns file with sips, and previews from qlmanage with a time limit. Cache the images.
- A slow or locked folder must never stop the scan. Save the result, so the app opens instantly next time with the scan date and a rescan button.

Before it's installed, the page can't see my disk. Show realistic sample data there and an "Install" button, with every animation working.

Before you finish, check that no label is cut off, the balls never cover the number or the button once they settle, and the Clean flow works from start to finish. Then tell me in two or three lines how to install it.`;
