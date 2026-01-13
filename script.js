document.querySelectorAll('.primary').forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.closest('.contact')) {
      alert('Message sent — we\'ll be in touch!');
    } else {
      alert('Thanks for your interest!');
    }
    btn.classList.add('clicked');
    setTimeout(()=>btn.classList.remove('clicked'), 300);
  });
});
