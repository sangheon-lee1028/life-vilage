"""world3d/src 의 파일을 이어 붙여 prototype.html 하나를 만든다. (python build.py)
head.html + 01~NN-*.js (이름 순) + tail.html. 생성된 prototype.html 은 직접 고치지 않는다."""
import glob, os
here = os.path.dirname(os.path.abspath(__file__))
src = os.path.join(here, "src")
parts = [open(os.path.join(src, "head.html"), encoding="utf-8").read()]
for f in sorted(g for g in glob.glob(os.path.join(src, "[0-9]*.js")) if not os.path.basename(g).startswith("08")):
    parts.append("\n/* ---- %s ---- */\n" % os.path.basename(f))
    parts.append(open(f, encoding="utf-8").read())
parts.append(open(os.path.join(src, "tail.html"), encoding="utf-8").read())
out = "".join(parts)
open(os.path.join(here, "prototype.html"), "w", encoding="utf-8").write(out)
print("prototype.html %d bytes, %d js files" % (len(out.encode("utf-8")), len(glob.glob(os.path.join(src, "[0-9]*.js")))))
