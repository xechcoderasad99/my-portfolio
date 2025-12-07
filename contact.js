const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (name === '' || email === '' || message === '') {
    alert('Please fill in all fields.');
    return;
  }

  if (!validateEmail(email)) {
    alert('Please enter a valid email.');
    return;
  }

  const contactData = {
    name: name,
    email: email,
    message: message,
    date: new Date().toLocaleString()
  };

  let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
  contacts.push(contactData);
  localStorage.setItem('contacts', JSON.stringify(contacts));

  alert('Thank you, ' + name + '! Your message has been saved locally.');
  contactForm.reset();
});

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

