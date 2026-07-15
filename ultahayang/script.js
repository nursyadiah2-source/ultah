// Mengambil element DOM yang dibutuhkan
const envelopeBtn = document.getElementById('envelope-btn');
const seeAttachmentBtn = document.getElementById('see-attachment-btn');
const bgMusic = document.getElementById('bg-music');

const page1 = document.getElementById('page-1');
const page2 = document.getElementById('page-2');
const page3 = document.getElementById('page-3');

// 1. Klik Amplop untuk memutar musik dan masuk ke Halaman Surat
envelopeBtn.addEventListener('click', () => {
    // Putar musik (mengatasi autoplay block dari browser)
    bgMusic.play().catch(error => {
        console.log("Musik gagal diputar otomatis karena kebijakan browser:", error);
    });

    // Transisi Halaman 1 ke Halaman 2
    page1.classList.remove('active');
    page1.classList.add('hidden');
    
    setTimeout(() => {
        page2.classList.remove('hidden');
        page2.classList.add('active');
    }, 500); // Delay setengah detik agar transisi smooth
});

// 2. Klik "see attachment" untuk membuka kejutan utama
seeAttachmentBtn.addEventListener('click', () => {
    // Transisi Halaman 2 ke Halaman 3
    page2.classList.remove('active');
    page2.classList.add('hidden');
    
    setTimeout(() => {
        page3.classList.remove('hidden');
        page3.classList.add('active');
    }, 500);
});