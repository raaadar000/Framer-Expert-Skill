"""Offline comparisons of reviewed layer pairs or aligned image captures."""
import argparse
import json
import math
from pathlib import Path


def index(path):
    rows = json.loads(path.read_text(encoding="utf-8-sig"))
    if not isinstance(rows, list):
        raise ValueError(f"{path}: expected an array")
    result = {}
    for i, row in enumerate(rows):
        if not isinstance(row, dict) or not isinstance(row.get("key"), str) or not row["key"].strip():
            raise ValueError(f"{path}: missing key at row {i}")
        key = row["key"]
        if key in result:
            raise ValueError(f"{path}: ambiguous key {key}")
        for prop, allowed in {"position": ("flow", "absolute", "sticky", "fixed"),
                              "width": ("fill", "fit", "fixed", "relative"),
                              "height": ("fill", "fit", "fixed", "relative")}.items():
            if row.get(prop) is not None and row[prop] not in allowed:
                raise ValueError(f"{key}: normalize {prop}")
        for prop in ("x", "y", "w", "h", "gap"):
            x = row.get(prop)
            if x is not None and (type(x) not in (int, float) or not math.isfinite(x)):
                raise ValueError(f"{key}: invalid {prop}")
        result[key] = row
    return result


def layers(a, b, tol):
    left, right = index(a), index(b)
    findings = []
    for key in sorted(left.keys() | right.keys()):
        if key not in left or key not in right:
            findings.append(dict(key=key, status="source-only" if key in left else "target-only"))
            continue
        x, y = left[key], right[key]
        for field in ("parent", "position", "width", "height", "left", "right", "top", "bottom", "x", "y", "w", "h",
                      "gap", "text", "font", "visible", "binding", "link", "layout", "clip"):
            u, v = x.get(field), y.get(field)
            if u is None or v is None:
                if u != v or field in ("width", "height", "position"):
                    findings.append(dict(key=key, field=field, status="unknown"))
                continue
            if field in ("x", "y", "w", "h", "gap") and abs(u-v) <= tol:
                continue
            if u == v:
                continue
            risk = "high" if field in ("parent", "position", "binding", "link", "left", "right", "top", "bottom") or (
                field in ("width", "height") and u in ("fill", "fit") and v == "fixed") else "review"
            findings.append(dict(key=key, field=field, source=u, target=v, status=risk))
    return dict(paired=len(left.keys() & right.keys()), findings=findings)


def pixels(a, b, out, threshold):
    from PIL import Image, ImageChops
    def read(path):
        with Image.open(path) as im:
            rgba = im.convert("RGBA")
            return Image.alpha_composite(Image.new("RGBA", im.size, "white"), rgba).convert("RGB")
    x, y = read(a), read(b)
    if x.size != y.size:
        raise ValueError(f"Different sizes {x.size} / {y.size}. Align viewport, scale and crop first.")
    channels = ImageChops.difference(x, y).split()
    mask = ImageChops.lighter(ImageChops.lighter(*channels[:2]), channels[2])
    mask = mask.point(lambda v: 255 if v > threshold else 0)
    count = mask.histogram()[255]
    with out.open("xb") as target:
        mask.save(target, "PNG")
    return dict(size=x.size, changed_pixels=count, ratio=count/(x.width*x.height),
                bounding_box=mask.getbbox(), threshold=threshold)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="mode", required=True)
    for name in ("layers", "pixels"):
        cmd = commands.add_parser(name)
        cmd.add_argument("source", type=Path)
        cmd.add_argument("target", type=Path)
        if name == "layers":
            cmd.add_argument("--tolerance", type=float, default=1.0)
        else:
            cmd.add_argument("mask", type=Path)
            cmd.add_argument("--threshold", type=int, default=16)
    args = parser.parse_args()
    try:
        if args.mode == "layers":
            if not math.isfinite(args.tolerance) or args.tolerance < 0:
                parser.error("Use a nonnegative finite tolerance in CSS pixels")
            report = layers(args.source, args.target, args.tolerance)
        else:
            if not 0 <= args.threshold <= 255:
                parser.error("Threshold must be between 0 and 255")
            report = pixels(args.source, args.target, args.mask, args.threshold)
        print(json.dumps(report, indent=2, ensure_ascii=False))
    except (ValueError, OSError, ImportError) as err:
        parser.error(str(err))


if __name__ == "__main__":
    main()
