// tiny helper to set the current year and add a little sparkle on hover
document.getElementById('year').textContent = new Date().getFullYear();

// optional confetti sparkle on link hover (lightweight, no lib)
const emailLink = document.querySelector('.email');
if (emailLink) {
  emailLink.addEventListener('mouseenter', () => {
    const burst = document.createElement('span');
    burst.className = 'burst';
    emailLink.appendChild(burst);
    setTimeout(() => burst.remove(), 600);
  });
}
