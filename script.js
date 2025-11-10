// Gallery hover effect
const gallery = document.querySelector('.gallery');
const photos = Array.from(document.querySelectorAll('.gallery-photo'));

photos.forEach(photo => {
  photo.addEventListener('mouseenter', () => {
    photo.classList.add('hovered');
    gallery.classList.add('has-hover');
  });

  photo.addEventListener('mouseleave', () => {
    photo.classList.remove('hovered');
    const anyHovered = photos.some(p => p.classList.contains('hovered'));
    if (!anyHovered) gallery.classList.remove('has-hover');
  });
});

// Dark/Light toggle switch
const toggleSwitch = document.getElementById('theme-toggle');
const modeLabel = document.getElementById('mode-label');

toggleSwitch.addEventListener('change', () => {
  document.body.classList.toggle('dark', toggleSwitch.checked);

  if (toggleSwitch.checked) {
    modeLabel.textContent = "☀️ Light Mode";
  } else {
    modeLabel.textContent = "🌙 Dark Mode";
  }
});
