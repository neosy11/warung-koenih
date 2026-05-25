// ── NAV ──
function toggleNav() {
  document.getElementById('navLinks').classList.toggle('open');
}

window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  nav.style.background = window.scrollY > 40
    ? 'rgba(8,11,18,0.92)'
    : 'rgba(8,11,18,0.7)';
});

// ── REVEAL ON SCROLL ──
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => observer.observe(el));

// ── FAQ ──
function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const isOpen = answer.classList.contains('open');
  document.querySelectorAll('.faq-a').forEach(a => a.classList.remove('open'));
  document.querySelectorAll('.faq-q').forEach(q => q.classList.remove('open'));
  if (!isOpen) {
    answer.classList.add('open');
    btn.classList.add('open');
  }
}

// ── FORM MULTI-STEP ──
let currentStep = 1;
const totalSteps = 4;
let selectedServices = [];
let selectedStyle = '';
let uploadedFiles = [];

function updateProgress(step) {
  for (let i = 1; i <= totalSteps; i++) {
    const dot = document.getElementById('dot-' + i);
    const label = document.getElementById('label-' + i);
    dot.className = 'step-dot';
    label.className = 'step-label-item';
    if (i < step) {
      dot.className = 'step-dot done';
      dot.innerHTML = '✓';
      label.className = 'step-label-item done';
      if (i < totalSteps) {
        document.getElementById('line-' + i).style.width = '100%';
      }
    } else if (i === step) {
      dot.className = 'step-dot active';
      dot.innerHTML = i;
      label.className = 'step-label-item active';
      if (i > 1) document.getElementById('line-' + (i-1)).style.width = '100%';
    } else {
      dot.innerHTML = i;
      if (i > 1 && i-1 < totalSteps) {
        document.getElementById('line-' + (i-1)).style.width = '0%';
      }
    }
  }
}

function validateStep(step) {
  let valid = true;
  if (step === 1) {
    const name = document.getElementById('f-name');
    const brand = document.getElementById('f-brand');
    const email = document.getElementById('f-email');
    const wa = document.getElementById('f-wa');
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.value.trim()) { name.classList.add('error'); document.getElementById('err-name').classList.add('show'); valid = false; }
    else { name.classList.remove('error'); document.getElementById('err-name').classList.remove('show'); }

    if (!brand.value.trim()) { brand.classList.add('error'); document.getElementById('err-brand').classList.add('show'); valid = false; }
    else { brand.classList.remove('error'); document.getElementById('err-brand').classList.remove('show'); }

    if (!emailRe.test(email.value)) { email.classList.add('error'); document.getElementById('err-email').classList.add('show'); valid = false; }
    else { email.classList.remove('error'); document.getElementById('err-email').classList.remove('show'); }

    if (!wa.value.trim()) { wa.classList.add('error'); document.getElementById('err-wa').classList.add('show'); valid = false; }
    else { wa.classList.remove('error'); document.getElementById('err-wa').classList.remove('show'); }
  }
  if (step === 2) {
    if (selectedServices.length === 0) {
      document.getElementById('err-service').classList.add('show');
      valid = false;
    } else {
      document.getElementById('err-service').classList.remove('show');
    }
  }
  if (step === 3) {
    const desc = document.getElementById('f-desc');
    if (!desc.value.trim()) { desc.classList.add('error'); document.getElementById('err-desc').classList.add('show'); valid = false; }
    else { desc.classList.remove('error'); document.getElementById('err-desc').classList.remove('show'); }
  }
  return valid;
}

function nextStep(step) {
  if (!validateStep(step)) return;
  if (step < totalSteps) {
    document.getElementById('step-' + step).classList.remove('active');
    currentStep = step + 1;
    document.getElementById('step-' + currentStep).classList.add('active');
    updateProgress(currentStep);
    if (currentStep === 4) populateSummary();
  }
}

function prevStep(step) {
  if (step > 1) {
    document.getElementById('step-' + step).classList.remove('active');
    currentStep = step - 1;
    document.getElementById('step-' + currentStep).classList.add('active');
    updateProgress(currentStep);
  }
}

function toggleChip(chip) {
  const val = chip.dataset.val;
  chip.classList.toggle('selected');
  if (chip.classList.contains('selected')) {
    selectedServices.push(val);
  } else {
    selectedServices = selectedServices.filter(s => s !== val);
  }
}

function selectStyle(el) {
  document.querySelectorAll('.style-option').forEach(s => s.classList.remove('selected'));
  el.classList.add('selected');
  selectedStyle = el.dataset.val;
}

// Upload
function handleFiles(e) {
  Array.from(e.target.files).forEach(addFile);
}

function dragOver(e) {
  e.preventDefault();
  document.getElementById('uploadArea').classList.add('drag-over');
}

function dragLeave() {
  document.getElementById('uploadArea').classList.remove('drag-over');
}

function dropFile(e) {
  e.preventDefault();
  dragLeave();
  Array.from(e.dataTransfer.files).forEach(addFile);
}

function addFile(file) {
  if (uploadedFiles.length >= 5) return;
  uploadedFiles.push(file);
  renderFileList();
}

function removeFile(idx) {
  uploadedFiles.splice(idx, 1);
  renderFileList();
}

function renderFileList() {
  const container = document.getElementById('uploadedFiles');
  container.innerHTML = uploadedFiles.map((f, i) => `
    <div class="uploaded-file">
      <span>📎 ${f.name} <span style="color: var(--text3);">(${(f.size/1024).toFixed(0)} KB)</span></span>
      <button class="file-remove" onclick="removeFile(${i})">✕</button>
    </div>
  `).join('');
}

// Budget
const budgetValues = [1,1.5,2,2.5,3,3.5,4,4.5,5,6,7,8,9,10,11,12,13,14,15,20];
function updateBudget(val) {
  const amount = budgetValues[val - 1] || val;
  const label = amount >= 20 ? 'Rp 20.000.000+' : `Rp ${(amount * 1000000).toLocaleString('id-ID')}`;
  document.getElementById('budgetDisplay').textContent = label;
  document.getElementById('sum-budget').textContent = label;
  const pct = ((val - 1) / 19) * 100;
  document.getElementById('budgetSlider').style.background =
    `linear-gradient(90deg, var(--accent) ${pct}%, var(--border2) ${pct}%)`;
}

function populateSummary() {
  document.getElementById('sum-name').textContent = document.getElementById('f-name').value || '—';
  document.getElementById('sum-brand').textContent = document.getElementById('f-brand').value || '—';
  const labels = { 'ui-ux':'UI/UX', 'branding':'Branding', 'web':'Web Design', 'socmed':'Socmed', 'motion':'Motion', 'print':'Print', 'other':'Lainnya' };
  document.getElementById('sum-service').textContent = selectedServices.map(s => labels[s] || s).join(', ') || '—';
  const styleLabels = { 'minimalis':'Minimalis', 'bold':'Bold', 'futuristic':'Futuristik', 'elegant':'Elegan', 'playful':'Playful', 'corporate':'Korporat' };
  document.getElementById('sum-style').textContent = styleLabels[selectedStyle] || '—';
  updateBudget(document.getElementById('budgetSlider').value);
}

function submitForm() {
  // Animate button
  const btn = event.target;
  btn.textContent = '⏳ Mengirim...';
  btn.disabled = true;

  setTimeout(() => {
    document.querySelectorAll('.form-step').forEach(s => s.style.display = 'none');
    document.getElementById('formProgress').style.display = 'none';
    document.querySelector('.step-labels').style.display = 'none';
    document.getElementById('formSuccess').style.display = 'block';
  }, 1200);
}

function resetForm(e) {
  e.preventDefault();
  document.querySelectorAll('.form-step').forEach(s => { s.style.display = ''; s.classList.remove('active'); });
  document.getElementById('formProgress').style.display = '';
  document.querySelector('.step-labels').style.display = '';
  document.getElementById('formSuccess').style.display = 'none';
  document.getElementById('step-1').classList.add('active');
  currentStep = 1;
  selectedServices = [];
  selectedStyle = '';
  uploadedFiles = [];
  document.querySelectorAll('.service-chip').forEach(c => c.classList.remove('selected'));
  document.querySelectorAll('.style-option').forEach(s => s.classList.remove('selected'));
  document.querySelectorAll('.form-input, .form-textarea').forEach(f => { f.value = ''; f.classList.remove('error'); });
  document.querySelectorAll('.form-error-msg').forEach(e => e.classList.remove('show'));
  document.getElementById('uploadedFiles').innerHTML = '';
  updateProgress(1);
  updateBudget(5);
}

// Init
updateBudget(5);
