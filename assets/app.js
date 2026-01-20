// seating.html: テーブル検索（端末内だけで完結）
(() => {
  const input = document.getElementById('search');
  const cards = Array.from(document.querySelectorAll('.table'));
  if (!input || cards.length === 0) return;

  const normalize = (s) => (s || '').toString().trim().toLowerCase();

  input.addEventListener('input', () => {
    const q = normalize(input.value);
    cards.forEach(card => {
      const text = normalize(card.textContent);
      const keywords = normalize(card.getAttribute('data-keywords'));
      const hit = !q || text.includes(q) || keywords.includes(q);
      card.style.display = hit ? '' : 'none';
    });
  });
})();
