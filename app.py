from pathlib import Path
from flask import Flask, render_template

app = Flask(__name__)


@app.route("/")
def index():
    image_folder = Path(app.static_folder) / "images"
    supported = {".jpg", ".jpeg", ".png", ".webp"}
    gallery_images = sorted(
        file.name for file in image_folder.iterdir()
        if file.is_file() and file.suffix.lower() in supported and file.name != "first-meeting.jpg"
    )
    return render_template("index.html", gallery_images=gallery_images)


if __name__ == "__main__":
    app.run(debug=True)
