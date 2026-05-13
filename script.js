// ============================================================
//  THE HERTA — Business Card Builder · script.js
// ============================================================

/* ---- DOM References ---- */
const card        = document.getElementById('card');
const nameInput   = document.getElementById('nameInput');
const emailInput  = document.getElementById('emailInput');
const majorInput  = document.getElementById('majorInput');
const roleInput   = document.getElementById('roleInput');
const themeInput  = document.getElementById('themeInput');
const dateInput   = document.getElementById('dateInput');
const applyBtn    = document.getElementById('applyBtn');

const previewName  = document.getElementById('previewName');
const previewRole  = document.getElementById('previewRole');
const previewTheme = document.getElementById('previewTheme');
const previewDate  = document.getElementById('previewDate');
const previewEmail = document.getElementById('previewEmail');
const previewMajor = document.getElementById('previewMajor');
const avatarText   = document.getElementById('avatarText');
const qrContainer  = document.getElementById('qrcode');

/* ---- Set default date to today ---- */
const today = new Date().toISOString().split('T')[0];
dateInput.value = today;
previewDate.textContent = today;

/* ---- Flip card on click ---- */
card.addEventListener('click', () => {
  card.classList.toggle('flipped');
});

/* ---- Generate initials avatar ---- */
function getInitials(name) {
  if (!name.trim()) return 'HK';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/* ---- QR Code generator ---- */
let qrInstance = null;

function generateQR(text) {
  qrContainer.innerHTML = '';
  const qrText = text.trim() || 'https://starrail.hoyoverse.com';

  try {
    qrInstance = new QRCode(qrContainer, {
      text: qrText,
      width: 80,
      height: 80,
      colorDark: '#0b0118',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.M,
    });
  } catch (e) {
    qrContainer.innerHTML = '<p style="font-size:0.5rem;color:#888;text-align:center">QR Error</p>';
  }
}

/* ---- Apply theme class ---- */
function applyTheme(themeValue) {
  card.classList.remove('theme-void', 'theme-gold');
  if (themeValue === 'Void Dark')   card.classList.add('theme-void');
  if (themeValue === 'Amber Gold')  card.classList.add('theme-gold');
}

/* ---- Apply button handler ---- */
applyBtn.addEventListener('click', () => {
  const name  = nameInput.value.trim()  || 'Nama Kamu';
  const email = emailInput.value.trim() || 'email@email.com';
  const major = majorInput.value.trim() || 'Teknologi Informasi';
  const role  = roleInput.value;
  const theme = themeInput.value;
  const date  = dateInput.value || today;

  /* Update preview */
  previewName.textContent  = name;
  previewRole.textContent  = role;
  previewTheme.textContent = theme;
  previewDate.textContent  = date;
  previewEmail.textContent = email;
  previewMajor.textContent = major;
  avatarText.textContent   = getInitials(name);

  /* Apply theme */
  applyTheme(theme);

  /* Generate QR */
  generateQR(email);

  /* Button feedback */
  applyBtn.textContent = '✦ Data Diterapkan!';
  applyBtn.style.background = 'linear-gradient(135deg, #0a7a5e, #0fa87c)';
  setTimeout(() => {
    applyBtn.innerHTML = '<span class="btn-glow"></span>✦ Terapkan Data';
    applyBtn.style.background = '';
  }, 1800);
});

/* ---- Live preview on typing (name → initials) ---- */
nameInput.addEventListener('input', () => {
  const raw = nameInput.value.trim();
  previewName.textContent = raw || 'Nama Kamu';
  avatarText.textContent  = getInitials(raw);
});

/* ---- Initial QR (placeholder) ---- */
generateQR('https://starrail.hoyoverse.com');

/* ---- Crystal Particle Generator ---- */
(function createParticles() {
  const container = document.getElementById('particles');
  const count = 35;
  const colors = ['#a8d8ff', '#daf0ff', '#f0d060', '#c8a0ff', '#ffffff'];

  for (let i = 0; i < count; i++) {
    const span = document.createElement('span');

    const size   = Math.random() * 4 + 2;
    const left   = Math.random() * 100;
    const delay  = Math.random() * 18;
    const dur    = Math.random() * 14 + 10;
    const color  = colors[Math.floor(Math.random() * colors.length)];

    span.style.cssText = `
      left: ${left}%;
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      box-shadow: 0 0 ${size * 2}px ${color};
      animation-duration: ${dur}s;
      animation-delay: ${delay}s;
    `;

    container.appendChild(span);
  }
})();

/* ---- Card tilt on mouse move (desktop) ---- */
(function cardTilt() {
  const wrap = document.querySelector('.perspective-wrap');

  // Tilt diterapkan ke WRAPPER, bukan ke .card
  // Sehingga CSS transform flip pada .card tidak pernah ditimpa inline style
  wrap.addEventListener('mousemove', (e) => {
    if (card.classList.contains('flipped')) {
      wrap.style.transform = '';
      return;
    }

    const rect = wrap.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;

    wrap.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 8}deg)`;
    wrap.style.transition = 'transform 0.1s ease-out';
  });

  wrap.addEventListener('mouseleave', () => {
    wrap.style.transform = '';
    wrap.style.transition = 'transform 0.5s ease-out';
  });

  // Reset tilt wrapper setiap kali kartu di-flip
  card.addEventListener('click', () => {
    wrap.style.transform = '';
  });
})();