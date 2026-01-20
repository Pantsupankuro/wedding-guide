"""QRコード生成スクリプト
- まず `BASE_URL` を本番URLに変更してください（末尾 / を推奨）
- 例）https://example.github.io/wedding/
"""

from pathlib import Path
import qrcode

BASE_URL = "https://example.com/wedding/"  # ←ここを書き換え
OUT_DIR = Path("qr")
OUT_DIR.mkdir(exist_ok=True)

def make(name: str, url: str):
    img = qrcode.make(url)
    img.save(OUT_DIR / name)

def main():
    make("guide.png", BASE_URL)
    make("seating.png", BASE_URL + "seating.html")
    make("map.png", BASE_URL + "map.html")
    make("enishi.png", BASE_URL + "enishi.html")
    print("OK: qr/ に出力しました")

if __name__ == "__main__":
    main()
