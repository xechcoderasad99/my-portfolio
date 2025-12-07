const interestButtons = document.querySelectorAll('.interestBtn');

interestButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    alert('Thank you for your interest!');
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  });
});

