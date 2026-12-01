// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
menuBtn.addEventListener('click', () => {
  menuBtn.setAttribute('aria-expanded', nav.classList.toggle('open'));
});

// Project filters: a card is shown when its data-tags include the chosen filter.
const filters = document.querySelectorAll('.filters button');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(b => b.setAttribute('aria-pressed', b === button));
  const wanted = button.dataset.filter;
  document.querySelectorAll('.work .card').forEach(card => {
    card.hidden = wanted !== 'all' && !card.dataset.tags.split(' ').includes(wanted);
  });
  const deco = document.querySelector('.work .deco');
  if (deco) deco.style.display = wanted === 'all' ? '' : 'none';
}));
