# Our Countdown to 2027

## Add your photos and song
Put these in `assets/` (names are case-sensitive):
- `bg1.jpg`, `bg2.jpg`, `bg3.jpg`: rotating backgrounds
- `final.jpg`: your last photo, used on the New Year screen
- `music.mp3`: song for all pages
- `celebration.mp3`: song for the 1 January screen only

Different number of photos or song titles? Edit `PHOTOS`, `SONG` and `PARTY_SONG` at the top of `script.js`. Keep the New Year photo last.

For fast loading on phones, resize photos to about 1600 px on the long side (under 300 KB each) and export the song at 128 kbps.

## Run
Open `index.html`, or run `python3 -m http.server` and visit http://localhost:8000.

## Push to GitHub
Create an empty repository on github.com, then in this folder:

    git init
    git add .
    git commit -m "Countdown website"
    git branch -M main
    git remote add origin https://github.com/YOUR-NAME/YOUR-REPO.git
    git push -u origin main

## Deploy on Netlify
1. Add new project > Import an existing project > GitHub, and pick the repository.
2. Leave the build command empty and set the publish directory to `.`
3. Deploy. Your live URL is shown on the project page, and every push to `main` redeploys.

Anyone with the link (or access to a public repository) can see your photos.

## Test
`node test.js` checks the date calculations. Then check the music, wheels and finale on a real phone.
