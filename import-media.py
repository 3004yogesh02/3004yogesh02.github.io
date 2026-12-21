#!/usr/bin/env python3
"""Import the original Google Drive export into this static portfolio.
Usage: python import-media.py "C:\\Users\\You\\Downloads\\Projects.zip"
Also accepts an extracted folder. Requires FFmpeg and ffprobe for mobile-compatible media conversion.
No network requests, uploads or changes to original files.
"""
import argparse
import json
import re
import shutil
import subprocess
import tempfile
import zipfile
from pathlib import Path, PurePosixPath

ROOT = Path(__file__).resolve().parent
MANIFEST = ROOT / "assets" / "project-media-manifest.json"
MAP = ROOT / "js" / "media-local.js"
LIMIT = 24 * 1024 * 1024
FOLDERS = {
    "biped": "Biped", "fleet": "Futuristic Bots", "cartesian": "Cartesian Robotic Arm",
    "evit": "EVIT", "stepper": "Custom stepper motor driver", "potentiostat": "CV Potentiostat",
    "balance": "Self balancing car", "vision": "Esp32cam Object detection",
    "segments": "Custom seven segment - shift registers", "espnow": "EspNow Rx Tx",
    "line": "Line follower robot", "obstacle": "Obstacle avoidance car",
    "solar": "Solar Motorized Sand Cleaner", "weather": "Weather monitoring system",
    "wifi": "WiFi car", "surveillance": "WiFi Surveillance car",
}

def run(cmd):
    subprocess.run(cmd, check=True)

def duration(src):
    result = subprocess.check_output(["ffprobe", "-v", "error", "-show_entries",
        "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(src)], text=True)
    try:
        return max(1., float(result.strip()))
    except ValueError:
        return 0.

def transcode(src, dst):
    # Native HTML-video-compatible output, with the MP4 index at the start.
    base=["ffmpeg", "-nostdin", "-hide_banner", "-loglevel", "error", "-y", "-i", str(src),
          "-map", "0:v:0", "-map", "0:a?", "-vf",
          "scale=w='min(1280,iw)':h='min(1280,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2",
          "-c:v","libx264","-preset","fast","-pix_fmt","yuv420p","-profile:v","main","-level:v","4.1","-c:a","aac","-b:a","96k","-movflags","+faststart"]
    run(base+["-crf","25",str(dst)])
    if dst.stat().st_size>LIMIT:
        seconds=duration(src)
        if seconds:
            bitrate=max(70,int((LIMIT*.9*8/seconds)/1000-96))
            run(base+["-b:v",f"{bitrate}k","-maxrate",f"{bitrate}k","-bufsize",f"{bitrate*2}k",str(dst)])
    if dst.stat().st_size>LIMIT:
        print("  Warning: over 24 MiB; upload using git or compress further before hosting.")

def convert_photo(src, dst):
    # Re-encode large phone photos into efficient, broadly supported JPEGs.
    run(["ffmpeg","-nostdin","-hide_banner","-loglevel","error","-y","-i",str(src),
         "-frames:v","1","-vf","scale=w='min(1920,iw)':h='min(1920,ih)':force_original_aspect_ratio=decrease",
         "-c:v","mjpeg","-q:v","3","-pix_fmt","yuvj420p",str(dst)])

def read_previous():
    try:
        txt=MAP.read_text(encoding="utf-8")
        data=json.loads(txt.split("=",1)[1].strip().rstrip(";"))
        return {k:v for k,v in data.items() if isinstance(v,str) and (ROOT/v).is_file()}
    except (OSError, ValueError, IndexError):
        return {}

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source",type=Path,help="Drive ZIP file or extracted project folder")
    parser.add_argument("--dry-run",action="store_true",help="List matches without writing")
    args=parser.parse_args()
    source=args.source.expanduser().resolve()
    if not source.exists():
        parser.error("Source does not exist.")
    archive=zipfile.ZipFile(source) if source.is_file() and zipfile.is_zipfile(source) else None
    if archive is not None:
        entries=[(PurePosixPath(i.filename),i) for i in archive.infolist() if not i.is_dir()]
    elif source.is_dir():
        entries=[(PurePosixPath(p.relative_to(source).as_posix()),p) for p in source.rglob("*") if p.is_file()]
    else:
        parser.error("Source must be a .zip or extracted folder.")
    index={}
    for rel,obj in entries:
        index.setdefault(rel.name.casefold(),[]).append((rel,obj))
    files=json.loads(MANIFEST.read_text(encoding="utf-8"))["projects"]
    local=read_previous()
    missing=[]; matched=0
    try:
        for project in files:
            for media in project["media"]:
                id=media["id"]; name=media["name"]; is_video=media["type"]=="drive-video"
                # Original filenames are unique in the current catalog; folder is used if duplicated.
                candidates=index.get(name.casefold(),[])
                if len(candidates)>1:
                    folder=FOLDERS[project["id"]].casefold().strip()
                    candidates=[pair for pair in candidates if folder in [part.casefold().strip() for part in pair[0].parts[:-1]]]
                if len(candidates)!=1:
                    if id not in local:
                        missing.append(f"{project['title']}: {name} ({'ambiguous' if candidates else 'not found'})")
                    continue
                rel,obj=candidates[0];matched+=1
                if args.dry_run:
                    print(f"{project['id']}: {rel}")
                    continue
                if not (shutil.which("ffmpeg") and shutil.which("ffprobe")):
                    missing.append(f"{name} (install FFmpeg and ffprobe first)")
                    continue
                extension=".mp4" if is_video else ".jpg"
                subdir="videos" if is_video else "thumbnails"
                target=ROOT/"assets"/subdir/project["id"]/(id+extension)
                target.parent.mkdir(parents=True,exist_ok=True)
                print(f"Importing {name}",flush=True)
                try:
                    with tempfile.TemporaryDirectory() as tmp:
                        src=Path(tmp)/Path(name).name
                        if archive is not None:
                            with archive.open(obj) as f, src.open("wb") as out:
                                shutil.copyfileobj(f,out)
                        else:
                            shutil.copy2(obj,src)
                        dst=Path(tmp)/("converted"+extension)
                        if is_video:
                            transcode(src,dst)
                        else:
                            convert_photo(src,dst)
                        if not dst.stat().st_size:
                            raise ValueError("Empty converted file")
                        shutil.copy2(dst,target)
                    local[id]=target.relative_to(ROOT).as_posix()
                    print("  Saved",local[id],f"({target.stat().st_size/1024/1024:.1f} MiB)")
                except (OSError,ValueError,subprocess.CalledProcessError) as exc:
                    missing.append(f"{name} (conversion error: {exc})")
    finally:
        if archive:
            archive.close()
    if not args.dry_run:
        MAP.write_text("/* Local media paths. Generated by import-media.py. */\nwindow.PORTFOLIO_LOCAL_MEDIA = "+json.dumps(local,indent=2)+";\n",encoding="utf-8")
        # Bust the media map cache after each successful import.
        import time
        html = ROOT / "index.html"
        if html.is_file():
            old = html.read_text(encoding="utf-8")
            updated = re.sub(r'src="js/media-local\.js(?:\?v=[^"]*)?"',
                             f'src="js/media-local.js?v={int(time.time())}"', old)
            if updated != old:
                html.write_text(updated, encoding="utf-8")
    total=sum(len(project["media"]) for project in files)
    print(f"Matched {matched} / {total} files; {len(local)} available for direct native playback.")
    if missing:
        print("Not imported (original Drive fallback stays available):")
        print("\n".join(" - "+m for m in missing))
    return 1 if missing else 0

if __name__=="__main__":
    raise SystemExit(main())
