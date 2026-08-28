# Mystery Birthday Journey

A cinematic, eight-chapter friendship story for Zameer. The surprise is intentionally held until the final chapter.

## Run it

```powershell
python -m pip install -r requirements.txt
python app.py
```

Open `http://127.0.0.1:5000/`.

## Project layout

```
app.py
templates/index.html
static/css/style.css
static/js/script.js
static/images/
```

## Customize

- Put photos in `static/images/`. The opening image stays `first-meeting.jpg`; every other JPG, JPEG, PNG, or WebP image in that folder is shuffled across the remaining chapters each time the page reloads. See `static/images/README.txt` for the video name.
- The final video plays with sound when the visitor presses the last Continue button. Browser autoplay rules require that user interaction for sound.
- Change the friend and author names in the `CONFIG` block at the top of `static/js/script.js`.
- Story copy lives in `templates/index.html`; image elements are preceded by replacement comments.

## Navigation

Use the on-screen controls or Right Arrow to move forward. Escape restarts from Chapter 1. Pages switch without reloading.
