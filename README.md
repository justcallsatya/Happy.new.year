# New Year Countdown 2027

Plain HTML, CSS and JavaScript. No build step, no backend. Open `index.html` to run it.

## Push to GitHub
Create an empty repository on github.com, then in this folder:

    git init
    git add .
    git commit -m "New Year countdown"
    git branch -M main
    git remote add origin https://github.com/YOUR-NAME/new-year-countdown.git
    git push -u origin main

## Deploy on Netlify
1. Add new site > Import an existing project > GitHub.
2. Choose the repository.
3. Leave the build command empty, publish directory `.`, then Deploy.

Every later push redeploys automatically.

## Customise
- Backgrounds are illustrations drawn in code. For photos, add files you are licensed to use to `assets/backgrounds/` and list their paths in `PHOTOS` in `script.js`.
- Your own song: name it exactly `celebration.mp3`, put it in `assets/music/`, then commit and push. It plays on the final page after the music button is tapped. Without it, a built-in tune plays. Only publish music you have the right to share.
