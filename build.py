#!/usr/bin/env python3
"""
Gộp toàn bộ trang thành 1 file HTML duy nhất, dùng khi cần gửi email / nhúng
LMS chỉ nhận 1 file.

Cách dùng:
    python3 build.py
Kết quả:
    dist/mo-phong-dich-te.html

Cơ chế: đọc manifest.js để biết THỨ TỰ module cần gộp (đúng nguồn chân lý mà
trang thật dùng), rồi inline core/styles.css, core/shell.js, và từng
modules/<id>.js theo đúng thứ tự đó. Trong bản gộp, mọi module đã có sẵn nên
thay lời gọi loader động bằng init() trực tiếp.

THÊM MODULE MỚI: chỉ cần cập nhật manifest.js (và tạo file module). Chạy lại
build.py là bản gộp tự cập nhật — KHÔNG cần sửa gì trong chính script này.
"""
import re
import os

BASE = os.path.dirname(os.path.abspath(__file__))
INDEX = os.path.join(BASE, "index.html")
OUT_DIR = os.path.join(BASE, "dist")
OUT_FILE = os.path.join(OUT_DIR, "mo-phong-dich-te.html")

def read(rel_path):
    with open(os.path.join(BASE, rel_path), encoding="utf-8") as f:
        return f.read()

def read_manifest_ids():
    """Trich danh sach id module tu manifest.js ma khong can chay JS."""
    src = read("manifest.js")
    m = re.search(r"EPI_MANIFEST\s*=\s*\[(.*?)\]", src, re.S)
    if not m:
        raise SystemExit("Khong tim thay mang EPI_MANIFEST trong manifest.js")
    body = m.group(1)
    body = re.sub(r"//.*", "", body)  # bo comment de khong nhat nham
    return re.findall(r"['\"]([^'\"]+)['\"]", body)

def main():
    html = read("index.html")
    ids = read_manifest_ids()

    def replace_link(mo):
        return "<style>\n" + read(mo.group(1)) + "\n</style>"
    html = re.sub(r'<link\s+rel="stylesheet"\s+href="([^"]+)">', replace_link, html)

    html = re.sub(
        r'<script\s+src="core/shell\.js"></script>',
        lambda mo: "<script>\n" + read("core/shell.js") + "\n</script>",
        html,
    )

    modules_js = []
    for mid in ids:
        path = os.path.join(BASE, "modules", mid + ".js")
        if not os.path.exists(path):
            raise SystemExit('manifest liet ke "%s" nhung thieu file modules/%s.js' % (mid, mid))
        modules_js.append("/* ---- modules/%s.js ---- */\n%s" % (mid, read("modules/%s.js" % mid)))

    combined = (
        "<script>\n" + read("manifest.js") + "\n</script>\n"
        + "<script>\n" + "\n\n".join(modules_js) + "\n</script>\n"
        + "<script>init();</script>"
    )
    html = re.sub(
        r'<script\s+src="manifest\.js"></script>\s*<script>\s*loadModulesThenInit\(\);\s*</script>',
        lambda mo: combined,
        html,
    )

    os.makedirs(OUT_DIR, exist_ok=True)
    with open(OUT_FILE, "w", encoding="utf-8") as f:
        f.write(html)
    print("Da gop thanh:", OUT_FILE, "-", os.path.getsize(OUT_FILE), "bytes")
    print("So module da gop:", len(ids), "->", ", ".join(ids))

if __name__ == "__main__":
    main()
