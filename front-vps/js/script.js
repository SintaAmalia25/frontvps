// Theme Toggle
function toggleTheme() {
document.body.classList.toggle('dark-mode');
const themeIcon = document.querySelector('.theme-toggle i');
if (document.body.classList.contains('dark-mode')) {
themeIcon.className = 'fas fa-sun';
localStorage.setItem('theme', 'dark');
} else {
themeIcon.className = 'fas fa-moon';
localStorage.setItem('theme', 'light');
}
}
// Check saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
document.body.classList.add('dark-mode');
document.querySelector('.theme-toggle i').className = 'fas fa-sun';
}
// Navbar scroll effect
window.addEventListener('scroll', function() {
const navbar = document.getElementById('navbar');
if (window.scrollY > 50) {
navbar.classList.add('scrolled');
} else {
navbar.classList.remove('scrolled');
}
});
// Section Navigation
function showSection(sectionId) {
document.querySelectorAll('.section').forEach(section => {
section.classList.remove('active');
});
document.getElementById(sectionId).classList.add('active');
document.querySelectorAll('.nav-links a').forEach(link => {
link.classList.remove('active');
});
document.querySelectorAll('.nav-links a').forEach(link => {
if (link.getAttribute('onclick') === `showSection('${sectionId}')`) {
link.classList.add('active');
}
});
window.scrollTo({ top: 0, behavior: 'smooth' });
}
// Form Submission (Tanpa perlu login)
document.getElementById('complaintForm').addEventListener('submit', function(e) {
e.preventDefault();
const judul = document.getElementById('judul').value;
alert(`Terima kasih! Laporan "${judul}" telah berhasil dikirim.`);
this.reset();
});
// Login/Register Form (Opsional)
document.getElementById('loginForm')?.addEventListener('submit', function(e) {
e.preventDefault();
alert('Login berhasil!');
});
document.getElementById('registerForm')?.addEventListener('submit', function(e) {
e.preventDefault();
alert('Pendaftaran berhasil!');
});
// Toggle Login/Register
const container = document.querySelector('.container-login-page');
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');
if (registerBtn && loginBtn && container) {
registerBtn.addEventListener('click', () => container.classList.add('active'));
loginBtn.addEventListener('click', () => container.classList.remove('active'));
}
// Tab switching
const tabs = document.querySelectorAll('.tab-btn');
tabs.forEach(tab => {
tab.addEventListener('click', () => {
tabs.forEach(t => t.classList.remove('active'));
tab.classList.add('active');
});
});
// Scroll Animation
function checkScroll() {
const elements = document.querySelectorAll('.scroll-animation');
elements.forEach(element => {
const elementTop = element.getBoundingClientRect().top;
const elementVisible = 200;
if (elementTop < window.innerHeight - elementVisible) {
element.classList.add('visible');
}
});
}
window.addEventListener('scroll', checkScroll);
window.addEventListener('load', checkScroll);
window.addEventListener('resize', checkScroll);
document.querySelectorAll('.scroll-animation').forEach((element, index) => {
element.style.transitionDelay = `${index * 0.15}s`;
});
document.addEventListener('DOMContentLoaded', function() {
checkScroll();
});
