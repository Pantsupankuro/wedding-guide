// enishi.html: 最小2項目フォーム（年・関係）
// 推奨：Googleフォーム or Apps Script のエンドポイントにPOSTする
// ここではテンプレとして「未設定時は端末内で仮送信」にしています。

const FORM_ENDPOINT = ""; // ここに送信先URLを入れる（例：Google Apps Script Web App）
const YEARS_BACK = 60;    // 過去何年分を選択肢に入れるか

(() => {
  const form = document.getElementById('form');
  const status = document.getElementById('status');
  const yearSelect = form?.querySelector('select[name="year"]');
  if (!form || !status || !yearSelect) return;

  // 年の選択肢生成
  const now = new Date();
  const currentYear = now.getFullYear();
  for (let y = currentYear; y >= currentYear - YEARS_BACK; y--) {
    const opt = document.createElement('option');
    opt.value = String(y);
    opt.textContent = String(y) + "年";
    yearSelect.appendChild(opt);
  }

  const setStatus = (msg) => { status.textContent = msg; };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const payload = {
      year: data.get('year'),
      relation: data.get('relation'),
      // 追加しない：氏名/席/端末情報は入れない（安心設計）
      submittedAt: new Date().toISOString()
    };

    // 送信先未設定なら仮送信
    if (!FORM_ENDPOINT) {
      setStatus("送信ありがとうございました（※このテンプレでは送信先未設定のため、データは保存されません）");
      form.reset();
      return;
    }

    try {
      setStatus("送信中…");
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      setStatus("送信ありがとうございました！");
      form.reset();
    } catch (err) {
      console.error(err);
      setStatus("送信に失敗しました。通信環境をご確認ください。");
    }
  });
})();
