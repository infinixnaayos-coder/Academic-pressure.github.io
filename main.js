// Smooth fade-in when page loads
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});

// Modal for gallery descriptions
const modal = document.getElementById('modal');
const modalText = document.getElementById('modal-text');
const closeBtn = document.querySelector('.close');

document.querySelectorAll('.photo').forEach(photo => {
  photo.addEventListener('click', () => {
    const description = photo.getAttribute('data-desc');
    modalText.textContent = description;
    modal.style.display = 'flex';
  });
});

closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', e => {
  if (e.target === modal) modal.style.display = 'none';
});