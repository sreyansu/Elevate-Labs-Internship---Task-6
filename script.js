(function () {
  const form = document.getElementById('contactForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');

  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');
  const formSuccess = document.getElementById('formSuccess');

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i; // simple and practical
  const NAME_REGEX = /^[A-Za-zÀ-ÖØ-öø-ÿ'\-\s]{2,60}$/; // letters, spaces, apostrophes, hyphens

  function setError(inputEl, errorEl, message) {
    errorEl.textContent = message;
    inputEl.classList.add('error-state');
    inputEl.setAttribute('aria-invalid', 'true');
  }

  function clearError(inputEl, errorEl) {
    errorEl.textContent = '';
    inputEl.classList.remove('error-state');
    inputEl.removeAttribute('aria-invalid');
  }

  function validateName() {
    const value = nameInput.value.trim();
    if (!value) {
      setError(nameInput, nameError, 'Name is required.');
      return false;
    }
    if (!NAME_REGEX.test(value)) {
      setError(nameInput, nameError, 'Use 2–60 letters, spaces, apostrophes, or hyphens.');
      return false;
    }
    clearError(nameInput, nameError);
    return true;
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
      setError(emailInput, emailError, 'Email is required.');
      return false;
    }
    if (!EMAIL_REGEX.test(value)) {
      setError(emailInput, emailError, 'Enter a valid email like name@example.com.');
      return false;
    }
    clearError(emailInput, emailError);
    return true;
  }

  function validateMessage() {
    const value = messageInput.value.trim();
    if (!value) {
      setError(messageInput, messageError, 'Message is required.');
      return false;
    }
    if (value.length < 10) {
      setError(messageInput, messageError, 'Message should be at least 10 characters.');
      return false;
    }
    clearError(messageInput, messageError);
    return true;
  }

  // Live validation
  nameInput.addEventListener('input', validateName);
  emailInput.addEventListener('input', validateEmail);
  messageInput.addEventListener('input', validateMessage);

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    formSuccess.hidden = true; // hide previous success

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    if (!(isNameValid && isEmailValid && isMessageValid)) {
      // focus first invalid input
      if (!isNameValid) nameInput.focus();
      else if (!isEmailValid) emailInput.focus();
      else messageInput.focus();
      return;
    }

    // Simulate success without sending
    formSuccess.hidden = false;

    // Optionally clear the form while keeping success visible
    form.reset();

    // Remove error styles after reset
    [
      [nameInput, nameError],
      [emailInput, emailError],
      [messageInput, messageError],
    ].forEach(([inputEl, errorEl]) => clearError(inputEl, errorEl));
  });
})();
