// Preserve role across pages
const role = localStorage.getItem('eduverse-demo-role') || sessionStorage.getItem('eduverse-demo-role');
if (role) {
  sessionStorage.setItem('eduverse-demo-role', role);
}

// OTP State
let expectedOtp = '';
const expiryDuration = 180; // 3 minutes
let timeLeft = expiryDuration;
let retries = 3;

// OTP Generation
function generateOtp() {
  expectedOtp = Math.floor(10000000 + Math.random() * 90000000).toString();
  console.log("OTP (for demo):", expectedOtp);
  // Optional: show toast/console
}

// Timer
function startTimer() {
  const timerDisplay = document.getElementById('countdown');
  const timerBadge = document.getElementById('timerBadge');
  timeLeft = expiryDuration;

  const timer = setInterval(() => {
    timeLeft--;
    const m = Math.floor(timeLeft / 60);
    const s = timeLeft % 60;
    timerDisplay.textContent = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;

    if (timeLeft <= 0) {
      clearInterval(timer);
      timerBadge.classList.remove('active-green');
      timerDisplay.textContent = 'Expired';
    } else if (timeLeft < 30) {
      timerBadge.classList.add('active-green');
    }
  }, 1000);
}

document.addEventListener('DOMContentLoaded', () => {
  generateOtp();
  startTimer();
});

// OTP inputs
const inputs = Array.from(document.querySelectorAll('.otp-box'));
const verifyBtn = document.getElementById('verifyBtn');
const toast = document.getElementById('toast');

function showToast(msg, isError = false) {
  toast.textContent = msg;
  toast.style.borderColor = isError ? 'rgba(244, 63, 94, 0.5)' : 'rgba(0, 255, 170, 0.5)';
  toast.style.color = isError ? '#f43f5e' : '#00ffaa';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

inputs.forEach((input, index) => {
  input.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, '');
    if (e.target.value) {
      e.target.classList.add('filled');
      if (index < inputs.length - 1) inputs[index + 1].focus();
    } else {
      e.target.classList.remove('filled');
    }
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Backspace' && !input.value && index > 0) inputs[index - 1].focus();
  });
});

document.getElementById('otpForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const enteredOtp = inputs.map(i => i.value).join('');

  if (timeLeft <= 0) {
    showToast('OTP expired. Click Resend.', true);
    return;
  }

  if (enteredOtp !== expectedOtp) {
    retries--;
    document.querySelectorAll('.pill-retries span')[1].textContent = retries;
    showToast('Invalid code. ' + retries + ' attempts left.', true);
    inputs.forEach(i => { i.value = ''; i.classList.remove('filled'); });
    inputs[0].focus();
    if (retries <= 0) {
      verifyBtn.disabled = true;
      showToast('Too many attempts. Request new code.', true);
    }
    return;
  }

  verifyBtn.innerHTML = `<span>Authorizing HUD Node...</span>`;
  const role = localStorage.getItem('eduverse-demo-role') || sessionStorage.getItem('eduverse-demo-role');
  if (role) sessionStorage.setItem('eduverse-demo-role', role);
  setTimeout(() => window.location.href = 'command-center.html', 800);
});

document.getElementById('resendBtn').addEventListener('click', () => {
  generateOtp();
  startTimer();
  retries = 3;
  document.querySelectorAll('.pill-retries span')[1].textContent = retries;
  verifyBtn.disabled = false;
  showToast('New 8-digit OTP dispatched.');
});


(function initStars() {
  const canvas = document.getElementById('gl');
  if (!canvas || !window.THREE) return;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth/window.innerHeight, 1, 1000);
  camera.position.z = 400;
  const geom = new THREE.BufferGeometry();
  const pos = new Float32Array(500*3);
  for(let i=0; i<1500; i++) pos[i] = (Math.random()-0.5)*1200;
  geom.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const starField = new THREE.Points(geom, new THREE.PointsMaterial({color: 0x6bb7f7, size: 1.5, transparent: true, opacity: 0.4}));
  scene.add(starField);
  function animate() { requestAnimationFrame(animate); starField.rotation.y += 0.0003; renderer.render(scene, camera); }
  animate();
})();
