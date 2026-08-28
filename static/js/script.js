/* === QUICK CUSTOMIZATION === */
const CONFIG = { friendName: "Zameer", authorName: "Shiv" };
const DEFAULT_PHOTO_POOL = [
  'memory-01.jpg', 'memory-02.jpg', 'memory-03.jpg', 'memory-04.jpg',
  'timeline-01.jpg', 'timeline-02.jpg', 'timeline-03.jpg', 'timeline-04.jpg',
  'portrait.jpg', 'final-01.jpg', 'final-02.jpg', 'final-03.jpg', 'final-04.jpg'
];
const PHOTO_POOL = window.GALLERY_IMAGES?.length ? window.GALLERY_IMAGES : DEFAULT_PHOTO_POOL;

const pages = [...document.querySelectorAll('.story-page')];
const story = document.querySelector('#story');
const birthdayVideo = document.querySelector('.birthday-video');
let current = 0;
let transitioning = false;
let prankTimer;

function prepareVideoForReveal() {
  birthdayVideo.currentTime = 0;
  birthdayVideo.muted = true;
  birthdayVideo.volume = 1;
  birthdayVideo.play().catch(() => {});
}

function playFinalVideoWithSound() {
  birthdayVideo.currentTime = 0;
  birthdayVideo.muted = false;
  birthdayVideo.volume = 1;
  const playback = birthdayVideo.play();
  if (playback) {
    playback.catch(() => {
      document.querySelector('.finale').classList.add('needs-sound-tap');
    });
  }
}

function setPhotoSources() {
  pages.forEach((page) => {
    const pagePhotos = [...page.querySelectorAll('.photo[data-image]')];
    const uniquePhotos = [...PHOTO_POOL].sort(() => Math.random() - 0.5);
    let photoIndex = 0;
    pagePhotos.forEach((photo) => {
      if (!photo.classList.contains('hero-photo')) {
        photo.dataset.image = uniquePhotos[photoIndex % uniquePhotos.length];
        photoIndex += 1;
      }
      const file = photo.dataset.image;
      const img = new Image();
      img.onload = () => { photo.style.backgroundImage = `linear-gradient(135deg, rgba(8,8,14,.15), rgba(8,8,14,.45)), url("/static/images/${encodeURIComponent(file)}")`; photo.classList.add('has-image'); };
      img.src = `/static/images/${encodeURIComponent(file)}`;
    });
  });
}

function activate(index, instant = false) {
  if (transitioning || index === current || index < 0 || index >= pages.length) return;
  window.clearTimeout(prankTimer);
  transitioning = true;
  const outgoing = pages[current];
  const incoming = pages[index];
  if (index === pages.length - 2) prepareVideoForReveal();
  if (index === pages.length - 1) playFinalVideoWithSound();
  outgoing.classList.add('exit');
  const delay = instant ? 0 : 620;
  window.setTimeout(() => {
    outgoing.hidden = true; outgoing.classList.remove('active', 'exit');
    incoming.hidden = false;
    requestAnimationFrame(() => incoming.classList.add('active'));
    current = index;
    story.style.setProperty('--progress', `${(current / (pages.length - 1)) * 100}%`);
    if (current === pages.length - 2) {
      prankTimer = window.setTimeout(() => {
        if (current === pages.length - 2) activate(pages.length - 1);
      }, 10000);
    }
    window.setTimeout(() => { transitioning = false; }, instant ? 30 : 720);
  }, delay);
}

document.querySelectorAll('[data-next]').forEach((button) => button.addEventListener('click', () => activate(current + 1)));
document.querySelectorAll('[data-restart]').forEach((button) => button.addEventListener('click', () => activate(0)));
window.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight' && current !== pages.length - 2) { event.preventDefault(); activate(current + 1); }
  if (event.key === 'Escape') { event.preventDefault(); activate(0); }
});
document.querySelector('.finale').addEventListener('click', () => {
  if (current === pages.length - 1) {
    document.querySelector('.finale').classList.remove('needs-sound-tap');
    playFinalVideoWithSound();
  }
});

birthdayVideo.addEventListener('error', () => {
  document.querySelector('.finale').classList.add('needs-sound-tap');
});

document.querySelector('.final-copy h2').childNodes[0].nodeValue = `${CONFIG.friendName} `;
document.querySelector('.final-copy cite').textContent = `— From ${CONFIG.authorName}`;
document.querySelectorAll('.photo-card > span').forEach((label) => label.remove());
document.querySelectorAll('.timeline-photo, .scatter-photo, .final-photos .photo, .photo-film .photo')
  .forEach((photo) => { photo.textContent = ''; });
fetch(birthdayVideo.dataset.video, { method: 'HEAD' })
  .then((response) => {
    if (response.ok) {
      document.querySelector('.finale').classList.add('has-video');
    }
  })
  .catch(() => {});
setPhotoSources();
