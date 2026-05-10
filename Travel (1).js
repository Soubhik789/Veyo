const rates = {
  'silver-ground': 12,
  'gold-ground': 18,
  'platinum-ground': 35,
  'silver-air': 180,
  'gold-air': 260,
  'platinum-air': 420
};

const form = document.getElementById('fareForm');
const result = document.getElementById('fareResult');
const bookingForm = document.getElementById('bookingForm');
const bookingMessage = document.getElementById('bookingMessage');

form.addEventListener('submit', e => {
  e.preventDefault();
  const type = document.getElementById('serviceType').value;
  const distance = Number(document.getElementById('distance').value || 0);
  const fare = Math.max(0, rates[type] * distance);
  result.textContent = `Estimated fare: ₹${fare.toFixed(2)}`;
});

bookingForm.addEventListener('submit', e => {
  e.preventDefault();
  bookingMessage.style.display = 'block';
  bookingMessage.textContent = 'Booking confirmed. Your premium Veyo ride is on the way.';
});

const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.style.animationPlayState = 'running';
  });
}, { threshold: 0.2 });

revealItems.forEach(el => {
  el.style.animationPlayState = 'paused';
  observer.observe(el);
});