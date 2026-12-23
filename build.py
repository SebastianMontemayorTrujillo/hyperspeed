"""Build the offline edition with only the Python standard library."""
import base64
import csv
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def read(name):
    return (ROOT / name).read_text(encoding="utf-8")


def data(path):
    return base64.b64encode(path.read_bytes()).decode("ascii")


def build():
    audio = {p.stem: data(p) for p in sorted((ROOT / "voz").glob("*.mp3"))}
    with (ROOT / "voz/guion.csv").open(encoding="utf-8", newline="") as source:
        lines = {row["clip"]: row["texto"] for row in csv.DictReader(source)}
    if not audio or audio.keys() != lines.keys() or not all(audio.values()):
        raise ValueError("Revisa los audios de voz/ y las líneas de guion.csv")
    html = read("index.html")
    for name in ("css/main.css", "css/drawing.css", "css/hidden.css", "css/challenge.css",
                 "css/letters.css", "css/sentence.css", "js/letters.js", "js/sentence.js",
                 "assets/words.svg", "assets/valle.svg",
                 "js/progress.js", "js/challenge.js", "js/report.js", "js/hidden.js",
                 "js/stimuli.js", "js/drawing.js", "js/app.js", "LICENSE", "assets/OFL.txt",
                 "assets/onecourse-LICENSE.txt", "docs/imagenes.csv"):
        html = html.replace("{{" + name + "}}", read(name))
    html = html.replace("{{font}}", data(ROOT / "assets/fredoka.woff2"))
    for picture in ("mariposa", "canasta"):
        html = html.replace("{{" + picture + "}}", data(ROOT / "assets" / (picture + ".svg")))
    with (ROOT / "docs/imagenes.csv").open(encoding="utf-8", newline="") as source:
        names = [row["nombre"] for row in csv.DictReader(source)]
    pictures = {name: data(ROOT / "assets/reto" / (name + ".svg")) for name in names}
    html = html.replace("{{pictures}}", json.dumps(pictures, separators=(",", ":")))
    for tablet, filename in [(False, "hyperspeed.html"), (True, "ipad/index.html")]:
        keys = {key: key for key in lines if not key.endswith("-ipad")}
        if tablet:
            keys.update({key[:-5]: key for key in lines if key.endswith("-ipad")})
        script = {k: lines[v] for k, v in keys.items()}
        sound = {k: audio[v] for k, v in keys.items()}
        page = html.replace("{{tablet}}", json.dumps(tablet))
        page = page.replace("{{captions}}", json.dumps(script).replace("<", r"\u003c"))
        page = page.replace("{{audio}}", json.dumps(sound, separators=(",", ":")))
        if "{{" in page:
            raise ValueError("Marcador sin sustituir")
        output = ROOT / "dist" / filename
        output.parent.mkdir(parents=True, exist_ok=True)
        output.write_text(page, encoding="utf-8")
        print(output.relative_to(ROOT))


if __name__ == "__main__":
    build()
