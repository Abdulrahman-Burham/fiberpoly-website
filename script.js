document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();
    alert('شكرًا على رسالتك! سنقوم بالرد عليك قريبًا.');
    this.reset();
});