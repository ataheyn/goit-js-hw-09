const form = document.querySelector('.feedback-form');
const storageKey = 'feedback-form-state';
const { email, message } = form.elements;

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  email.value = typeof saved?.email === 'string' ? saved.email : '';
  message.value = typeof saved?.message === 'string' ? saved.message : '';
} catch {
  localStorage.removeItem(storageKey);
}

function readForm() {
  return { email: email.value.trim(), message: message.value.trim() };
}

form.addEventListener('input', () => {
  localStorage.setItem(storageKey, JSON.stringify(readForm()));
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = readForm();
  if (!data.email || !data.message) {
    alert('Please fill in both fields.');
    return;
  }
  console.log(data);
  localStorage.removeItem(storageKey);
  form.reset();
});
