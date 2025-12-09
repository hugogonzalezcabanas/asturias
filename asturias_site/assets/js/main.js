// Author: Hugo Gonzalez Cabanas; COURSE: CSCI220; Global JS
(function(){
  // Accessible toggle menu
  const btn = document.querySelector('.menu-toggle');
  const nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function(){
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isOpen));
      nav.querySelector('ul').style.display = isOpen ? 'none' : 'block';
    });
  }

  // Form validation
  const form = document.getElementById('contact');
  const feedback = document.getElementById('feedback');
  function validEmail(email){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  if (form) {
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      let errors = [];
      if (!name) errors.push('Name is required.');
      if (!email) errors.push('Email is required.');
      else if (!validEmail(email)) errors.push('Email format is not valid.');
      if (!message) errors.push('Message is required.');
      if (errors.length) {
        feedback.textContent = errors.join(' ');
        feedback.style.color = '#b00020';
      } else {
        feedback.textContent = 'Thanks! Your data passed validation (simulated).';
        feedback.style.color = '#0b3d2e';
        form.reset();
      }
    });
  }
})();
