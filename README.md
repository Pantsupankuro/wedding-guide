# 静的HTMLテンプレ（席次表 + 会場マップ + ご縁入力）

## 1) まずやること（編集ポイント）
- `seating.html` のテーブル内容を実名に置き換え
- `assets/map-placeholder.png` を会場の平面図画像に差し替え

## 2) 公開（おすすめ：GitHub Pages）
1. GitHubに新規リポジトリを作る（Public推奨）
2. このフォルダの中身をアップロード
3. Settings → Pages → Branch を `main` / root に設定
4. 表示されたURL（例： https://<user>.github.io/<repo>/ ）が本番URL

## 3) QRコード作成
- `generate_qr.py` の `BASE_URL` を本番URLに書き換え
- 実行： `python generate_qr.py`
- `qr/guide.png` が出ます（受付用などに印刷）

## 4) ご縁入力（2項目）の送信先
安全・簡単にやるなら Googleフォーム or Apps Script の Web App を推奨。
- 今のまま（FORM_ENDPOINT空）だと「送信ありがとう」と表示するだけで保存されません。
- 保存したい場合は `assets/enishi.js` の `FORM_ENDPOINT` を設定してください。

## 当日トラブル回避
- QRは「1種類」に統一
- iPhone/Androidで必ず読み取りテスト
- 予備で紙の席次表を数部用意（安心）
