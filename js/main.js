/* js/main.js */
/* Progressive enhancement and small interactions */

document.addEventListener('DOMContentLoaded', () => {
  setActiveNavLink();
  initRegistrationForm();
  initContactForm();
  initProgramFilter();
  initFAQToggles();
});

/* Mark current nav item by URL path */
function setActiveNavLink(){
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(a=>{
    const href = a.getAttribute('href');
    if(href === path || (href === 'index.html' && (path === ''|| path === 'index.html'))){
      a.classList.add('active');
      a.setAttribute('aria-current','page');
    } else {
      a.classList.remove('active');
      a.removeAttribute('aria-current');
    }
  });
}

/* REGISTRATION FORM HANDLING */
function initRegistrationForm(){
  const form = document.getElementById('registrationForm');
  if(!form) return;

  const fields = {
    fullName: form.querySelector('#fullName'),
    email: form.querySelector('#regEmail'),
    phone: form.querySelector('#phone'),
    program: form.querySelector('#program'),
    studyMode: form.querySelectorAll('input[name="studyMode"]'),
    intake: form.querySelector('#intake'),
    password: form.querySelector('#password'),
    confirmPassword: form.querySelector('#confirmPassword'),
    agree: form.querySelector('#agree'),
    optional: form.querySelector('#optional')
  };

  const showError = (el, msg) => {
    el.classList.add('input-error');
    let span = el.parentElement.querySelector('.error-msg');
    if(!span){
      span = document.createElement('div');span.className='error-msg';el.parentElement.appendChild(span);
    }
    span.textContent = msg;
    el.setAttribute('aria-invalid','true');
  };
  const clearError = (el) => {
    el.classList.remove('input-error');
    const span = el.parentElement.querySelector('.error-msg');
    if(span) span.remove();
    el.removeAttribute('aria-invalid');
  };

  const validateEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const validatePhone = (v) => v.trim().length >= 7;

  const checkAll = () => {
    let valid = true;
    // full name
    if(!fields.fullName.value.trim()){ showError(fields.fullName,'Full name is required'); valid=false } else clearError(fields.fullName);
    // email
    if(!validateEmail(fields.email.value)){ showError(fields.email,'Please provide a valid email'); valid=false } else clearError(fields.email);
    // phone
    if(!validatePhone(fields.phone.value)){ showError(fields.phone,'Please provide a valid phone'); valid=false } else clearError(fields.phone);
    // program
    if(!fields.program.value){ showError(fields.program,'Choose a program'); valid=false } else clearError(fields.program);
    // study mode - at least one
    const checkedMode = Array.from(fields.studyMode).some(r=>r.checked);
    if(!checkedMode){ 
      showError(fields.studyMode[0].closest('.form-row').querySelector('input'), 'Choose study mode'); valid=false;
    } else {
      clearError(fields.studyMode[0].closest('.form-row').querySelector('input'));
    }
    // intake
    if(!fields.intake.value){ showError(fields.intake,'Select intended intake date'); valid=false } else clearError(fields.intake);
    // password
    if(fields.password.value.length < 8){ showError(fields.password,'Password must be 8+ characters'); valid=false } else clearError(fields.password);
    if(fields.password.value !== fields.confirmPassword.value){ showError(fields.confirmPassword,'Passwords do not match'); valid=false } else clearError(fields.confirmPassword);
    // agree
    if(!fields.agree.checked){ showError(fields.agree, 'You must agree to the policy'); valid=false } else clearError(fields.agree);
    return valid;
  };

  // live validation on blur
  form.querySelectorAll('input,select').forEach(inp=>{
    inp.addEventListener('blur', checkAll);
  });

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    if(checkAll()){
      // show success confirmation and reset form to allow test
      const success = document.getElementById('regSuccess');
      success.innerHTML = `<div class="alert-success" role="status">Thank you, ${fields.fullName.value.trim()}! Your registration request has been received. We will email you at ${fields.email.value.trim()}.</div>`;
      form.reset();
      window.scrollTo({top:0,behavior:'smooth'});
    } else {
      // focus first invalid
      const firstInvalid = form.querySelector('.input-error');
      if(firstInvalid) firstInvalid.focus();
    }
  });
}

/* CONTACT FORM */
function initContactForm(){
  const form = document.getElementById('contactForm');
  if(!form) return;
  const name = form.querySelector('#contactName');
  const email = form.querySelector('#contactEmail');
  const subj = form.querySelector('#contactSubject');
  const msg = form.querySelector('#contactMessage');
  const antispam = form.querySelector('#antiSpamAnswer'); // math question
  const honeypot = form.querySelector('#hp'); // hidden field

  const show = (el, text) => {
    let p = el.parentElement.querySelector('.error-msg');
    if(!p){ p = document.createElement('div'); p.className='error-msg'; el.parentElement.appendChild(p); }
    p.textContent = text;
  };
  const clear = (el) => { const p = el.parentElement.querySelector('.error-msg'); if(p) p.remove(); };

  form.addEventListener('submit',(e)=>{
    e.preventDefault();
    // honeypot must be empty
    if(honeypot.value.trim() !== '') { // likely bot
      return show(form, 'Spam detected.');
    }
    let valid = true;
    if(name.value.trim().length < 2){ show(name,'Enter your name'); valid=false } else clear(name);
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)){ show(email,'Valid email required'); valid=false } else clear(email);
    if(subj.value.trim().length < 2){ show(subj,'Please add a subject'); valid=false } else clear(subj);
    if(msg.value.trim().length < 6){ show(msg,'Message is too short'); valid=false } else clear(msg);
    // anti-spam check (math): the form includes hidden fields with numbers
    const a = parseInt(form.querySelector('#a').value,10);
    const b = parseInt(form.querySelector('#b').value,10);
    if(parseInt(antispam.value,10) !== (a + b)){ show(antispam,'Incorrect answer'); valid=false } else clear(antispam);

    const feedback = document.getElementById('contactFeedback');
    if(valid){
      feedback.innerHTML = `<div class="alert-success" role="status">Thanks ${name.value.trim()} — your message has been sent. We'll contact you at ${email.value.trim()}.</div>`;
      form.reset();
    } else {
      if(feedback) feedback.innerHTML = '';
      const first = form.querySelector('.error-msg')?.previousElementSibling || form.querySelector('input,textarea');
      if(first) first.focus();
    }
  });
}

/* PROGRAM FILTER (simple JS interaction) */
function initProgramFilter(){
  const filter = document.getElementById('programFilter');
  if(!filter) return;
  const cards = Array.from(document.querySelectorAll('.program-card'));
  filter.addEventListener('input', (e)=>{
    const q = e.target.value.trim().toLowerCase();
    cards.forEach(card=>{
      const txt = (card.dataset.tags || card.textContent).toLowerCase();
      card.style.display = txt.includes(q) ? '' : 'none';
    });
  });
}

/* FAQ toggles / accordion (interactive behavior #2) */
function initFAQToggles(){
  document.querySelectorAll('.faq-item .faq-toggle').forEach(btn=>{
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const content = item.querySelector('.faq-content');
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      if(!expanded){
        content.style.maxHeight = content.scrollHeight + 'px';
      } else {
        content.style.maxHeight = null;
      }
    });
  });
}
