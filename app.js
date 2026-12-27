const searchInput = document.getElementById('searchInput');
const cards = [...document.querySelectorAll('.library-card')];
const emptyState = document.getElementById('emptyState');

searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;
  cards.forEach(card => {
    const matches = card.dataset.search.includes(query) || card.innerText.toLowerCase().includes(query);
    card.hidden = !matches;
    if (matches) visible++;
  });
  emptyState.hidden = visible !== 0;
});
