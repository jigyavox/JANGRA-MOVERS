
const menu = document.querySelector('.menu');
const links = document.querySelector('.links');

if (menu && links) {
  menu.addEventListener('click', () => {
    links.classList.toggle('open');
  });
}

// Scroll reveal animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => {
  observer.observe(element);
});

// WhatsApp enquiry form
const form = document.querySelector('#quoteForm');

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const data = new FormData(form);

    const message = [
      'JANGRA MOVERS ENQUIRY',
      'Name: ' + (data.get('name') || ''),
      'Phone: ' + (data.get('phone') || ''),
      'From: ' + (data.get('from') || ''),
      'To: ' + (data.get('to') || ''),
      'Service: ' + (data.get('service') || ''),
      'Details: ' + (data.get('details') || '')
    ].join('\n');

    const url = 'https://wa.me/919845927984?text=' +
      encodeURIComponent(message);

    window.open(url, '_blank');
  });
}
