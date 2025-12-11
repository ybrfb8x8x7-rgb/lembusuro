document.addEventListener('DOMContentLoaded', function() {
    const ctaButton = document.getElementById('ctaButton');
    const feedbackMessage = document.getElementById('feedbackMessage');
    const backgroundAudio = document.getElementById('background-audio'); 

    // Fungsi untuk memulai audio
    function playAudio() {
        if (backgroundAudio) {
            // Penggunaan .play() dalam try/catch untuk mengatasi pemblokiran autoplay
            backgroundAudio.play().catch(error => {
                console.log("Audio autoplay diblokir:", error);
                // Opsi: Jika diblokir, Anda bisa menampilkan ikon 'Unmute'
            });
        }
    }

    ctaButton.addEventListener('click', function() {
        // Coba putar audio saat CTA diklik (interaksi pengguna)
        playAudio(); 

        // Tampilkan pesan feedback
        feedbackMessage.textContent = 'Mengarahkan ke informasi Rute Pendakian...';
        
        // Scroll ke bagian "Rute"
        setTimeout(function() {
            const routeSection = document.getElementById('route');
            if (routeSection) {
                routeSection.scrollIntoView({ behavior: 'smooth' });
                feedbackMessage.textContent = 'Temukan jalur terbaik Anda!';
            }
        }, 1500); 
        
        // Ubah teks tombol sementara
        ctaButton.textContent = 'Memuat...';
        
        setTimeout(function() {
            ctaButton.textContent = 'Mulai Petualangan Anda';
        }, 3000); 
    });

    // Coba putar audio segera setelah DOM dimuat (mungkin diblokir oleh browser)
    playAudio(); 
});