// The dated slots live with their corresponding stories in index.html.
// Insert a photo only once it loads; a missing or invalid file leaves the caption in place.
const notePhotos = document.querySelectorAll('.note-photo[data-photo]');

function showNotePhoto(slot) {
  const image = new Image();
  image.alt = slot.dataset.alt ?? '';
  image.decoding = 'async';
  image.addEventListener('load', () => {
    image.width = image.naturalWidth;
    image.height = image.naturalHeight;
    slot.replaceChildren(image);
  }, { once: true });
  image.src = slot.dataset.photo;
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      showNotePhoto(target);
    }
  }, { rootMargin: '350px' });
  notePhotos.forEach((slot) => observer.observe(slot));
} else {
  notePhotos.forEach(showNotePhoto);
}
