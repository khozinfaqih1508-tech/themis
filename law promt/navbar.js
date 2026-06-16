// Logika JavaScript untuk Navbar Universal Klinik Hukum

document.addEventListener("DOMContentLoaded", () => {
    const hamburger = document.querySelector(".navbar-hamburger");
    const menu = document.querySelector(".navbar-menu");

    if (hamburger && menu) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            menu.classList.toggle("active");
        });

        // Tutup menu jika pengguna mengklik link menu (berguna untuk hash link)
        const menuLinks = document.querySelectorAll(".navbar-menu li a");
        menuLinks.forEach(link => {
            link.addEventListener("click", () => {
                hamburger.classList.remove("active");
                menu.classList.remove("active");
            });
        });
    }

    // Sorot link halaman aktif secara otomatis berdasarkan URL saat ini
    const currentPath = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll(".navbar-menu li a");
    
    let matched = false;
    navLinks.forEach(link => {
        const linkPath = link.getAttribute("href");
        if (currentPath === linkPath) {
            link.classList.add("active");
            matched = true;
        } else {
            link.classList.remove("active");
        }
    });

    // Default ke Beranda jika di root path "/"
    if (!matched && (currentPath === "" || currentPath === "index.html")) {
        const homeLink = document.querySelector('.navbar-menu li a[href="index.html"]');
        if (homeLink) homeLink.classList.add("active");
    }
});
