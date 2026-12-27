const nav = document.getElementById('nav');
document.getElementById('menuBtn').addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
const dialog = document.getElementById('adminDialog');
document.getElementById('adminOpen').addEventListener('click', () => dialog.showModal());
document.getElementById('adminClose').addEventListener('click', () => dialog.close());
document.getElementById('year').textContent = new Date().getFullYear();

const tabs = [...document.querySelectorAll('.tab')];
const cards = [...document.querySelectorAll('.resource-card')];
const search = document.getElementById('search');
let activeSection = 'all';
function filterCards() {
  const term = search.value.trim().toLowerCase();
  let shown = 0;
  cards.forEach(card => {
    const section = card.querySelector('h3').textContent;
    const matchesSection = activeSection === 'all' || section === activeSection;
    const matchesSearch = card.textContent.toLowerCase().includes(term);
    card.hidden = !(matchesSection && matchesSearch);
    if (!card.hidden) shown++;
  });
  document.getElementById('emptyNote').style.display = shown ? 'none' : 'block';
}
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(t => t.classList.remove('active'));
  tab.classList.add('active');
  activeSection = tab.dataset.section;
  filterCards();
}));
search.addEventListener('input', filterCards);
document.getElementById('fileCount').textContent = '0';
