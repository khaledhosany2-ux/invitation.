
// Countdown to Friday, 18 December 2026 at 8:00 PM (Egypt time).
const countdownTarget = new Date('2026-12-18T20:00:00+02:00').getTime();
const countdownNote = document.getElementById('countdownNote');

function updateCountdown() {
  const now = Date.now();
  let remaining = countdownTarget - now;

  if (remaining <= 0) {
    document.getElementById('countdown').innerHTML =
      '<p class="countdown-title">الفرحة بدأت! مستنيينكم ❤️</p>';
    countdownNote.textContent = 'الجمعة 18 ديسمبر 2026 – الساعة 8 مساءً';
    return;
  }

  const day = 24 * 60 * 60 * 1000;
  const hour = 60 * 60 * 1000;
  const minute = 60 * 1000;

  const days = Math.floor(remaining / day);
  remaining %= day;
  const hours = Math.floor(remaining / hour);
  remaining %= hour;
  const minutes = Math.floor(remaining / minute);
  const seconds = Math.floor((remaining % minute) / 1000);

  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

const audio = document.getElementById('weddingSong');
const toggle = document.getElementById('musicToggle');
const label = document.getElementById('musicLabel');

toggle.addEventListener('click', async () => {
  if (audio.paused) {
    try {
      await audio.play();
      label.textContent = 'إيقاف الأغنية';
      toggle.setAttribute('aria-label', 'إيقاف الموسيقى');
    } catch (error) {
      label.textContent = 'جرّب تشغيل الأغنية مرة تانية';
    }
  } else {
    audio.pause();
    label.textContent = 'شغّل الأغنية';
    toggle.setAttribute('aria-label', 'تشغيل الموسيقى');
  }
});

audio.addEventListener('ended', () => {
  label.textContent = 'شغّل الأغنية';
});
