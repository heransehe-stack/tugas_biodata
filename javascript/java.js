// Fitur 1: Mengubah warna Navbar secara otomatis/aktif berdasarkan posisi scroll saat ini
const sections = document.querySelectorAll("section");
const navLi = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    // Memeriksa jika posisi scroll sudah masuk ke area section terkait
    if (pageYOffset >= sectionTop - 150) {
      current = section.getAttribute("id");
    }
  });

  navLi.forEach((a) => {
    a.classList.remove("active");
    if (a.getAttribute("href").includes(current)) {
      a.classList.add("active");
    }
  });
});

// Fitur 2: Alert interaktif sederhana ketika foto profil diklik
const fotoProfil = document.getElementById("foto-profil");
const namaSaya = document.getElementById("nama").innerText;

fotoProfil.addEventListener("click", () => {
  alert(`Halo! Terima kasih sudah mengunjungi profil ${namaSaya}.`);
});
