/**
 * Fungsi untuk toggle menu navigasi di perangkat mobile 
 * (Diakses melalui window agar dapat dipanggil dari onclick="toggleMenu()" di HTML).
 */
window.toggleMenu = function() {
    const navMenu = document.getElementById('nav-menu');
    navMenu.classList.toggle('active');
};

// Karena semua kartu cerita sudah dimasukkan langsung di index.html, 
// kita tidak memerlukan kode JavaScript tambahan untuk memuat cerita.
// File ini sekarang hanya bertugas untuk fungsionalitas antarmuka (UI).