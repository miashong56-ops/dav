
// TAHUN OTOMATIS DI FOOTER
const footer = document.querySelector("footer");

if (footer) {
    footer.innerHTML = `
        <p>© ${new Date().getFullYear()} 
        Portofolio TJKT Fiber Optik</p>
    `;
}

// EFEK ANIMASI SAAT SCROLL
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

sections.forEach(section => {
    section.classList.add("hidden");
    observer.observe(section);
});

// EFEK KLIK MENU NAVIGASI
const menuLinks = document.querySelectorAll("nav a");

menuLinks.forEach(link => {
    link.addEventListener("click", function() {
        menuLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});

// EFEK HOVER FOTO
const photos = document.querySelectorAll(".card img");

photos.forEach(photo => {
    photo.addEventListener("mouseenter", function() {
        this.style.transform = "scale(1.04)";
        this.style.transition = "0.4s";
    });

    photo.addEventListener("mouseleave", function() {
        this.style.transform = "scale(1)";
    });
});

// PESAN SELAMAT DATANG
console.log("Website Portofolio TJKT berhasil dibuka!");
console.log("Selamat datang di Portofolio Fiber Optik!");
