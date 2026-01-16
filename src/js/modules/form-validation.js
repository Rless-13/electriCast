/**
 * Form Validation Module
 * Client-side validation with accessibility support
 */

export function initFormValidation() {
  const forms = document.querySelectorAll('form[data-validate]');

  if (!forms.length) return;

  forms.forEach(form => {
    const inputs = form.querySelectorAll('input, textarea, select');
    const honeypot = form.querySelector('.hp-field input');

    // Real-time validation on blur
    inputs.forEach(input => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) {
          validateField(input);
        }
      });
    });

    // Form submission
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Check honeypot (spam protection)
      if (honeypot && honeypot.value) {
        console.warn('Spam detected');
        return;
      }

      let isValid = true;
      inputs.forEach(input => {
        if (!validateField(input)) {
          isValid = false;
        }
      });

      if (isValid) {
        handleFormSubmit(form);
      } else {
        // Focus first invalid field
        const firstInvalid = form.querySelector('.is-invalid');
        if (firstInvalid) {
          firstInvalid.focus();
        }
      }
    });
  });
}

function validateField(input) {
  const value = input.value.trim();
  const type = input.type;
  const required = input.hasAttribute('required');
  let isValid = true;
  let errorMessage = '';

  // Skip honeypot field
  if (input.closest('.hp-field')) return true;

  // Required check
  if (required && !value) {
    isValid = false;
    errorMessage = 'Este campo es requerido';
  }

  // Email validation
  if (isValid && type === 'email' && value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      isValid = false;
      errorMessage = 'Por favor ingresa un email válido';
    }
  }

  // Phone validation
  if (isValid && type === 'tel' && value) {
    const phoneRegex = /^[\d\s\-\+\(\)]{7,20}$/;
    if (!phoneRegex.test(value)) {
      isValid = false;
      errorMessage = 'Por favor ingresa un teléfono válido';
    }
  }

  // Min length check
  const minLength = input.getAttribute('minlength');
  if (isValid && minLength && value.length < parseInt(minLength)) {
    isValid = false;
    errorMessage = `Mínimo ${minLength} caracteres`;
  }

  // Update UI
  updateFieldState(input, isValid, errorMessage);

  return isValid;
}

function updateFieldState(input, isValid, errorMessage) {
  const feedbackEl = input.parentElement.querySelector('.invalid-feedback');

  if (isValid) {
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
    input.setAttribute('aria-invalid', 'false');
  } else {
    input.classList.remove('is-valid');
    input.classList.add('is-invalid');
    input.setAttribute('aria-invalid', 'true');

    if (feedbackEl) {
      feedbackEl.textContent = errorMessage;
    }
  }
}

function handleFormSubmit(form) {
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;

  // Show loading state
  submitBtn.disabled = true;
  submitBtn.textContent = 'Enviando...';

  // Simulate form submission (replace with actual endpoint)
  setTimeout(() => {
    // Show success message
    const successMessage = document.createElement('div');
    successMessage.className = 'alert alert-success mt-3';
    successMessage.setAttribute('role', 'alert');
    successMessage.innerHTML = `
      <strong>¡Mensaje enviado!</strong> Nos pondremos en contacto contigo pronto.
    `;

    form.reset();
    form.querySelectorAll('.is-valid').forEach(el => el.classList.remove('is-valid'));
    form.appendChild(successMessage);

    // Reset button
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;

    // Remove success message after 5 seconds
    setTimeout(() => {
      successMessage.remove();
    }, 5000);
  }, 1000);
}
