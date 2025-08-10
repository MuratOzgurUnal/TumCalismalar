document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. tsParticles Arka Planını Başlatma ---
    tsParticles.load("tsparticles", {
        fpsLimit: 60,
        particles: {
            number: { value: 80, density: { enable: true, value_area: 800 } },
            color: { value: "#ffd700" },
            shape: { type: "circle" },
            opacity: { value: 0.5, random: true, },
            size: { value: 3, random: true, },
            links: { enable: true, distance: 150, color: "#ffd700", opacity: 0.4, width: 1 },
            move: { enable: true, speed: 2, direction: "none", out_mode: "out", }
        },
        interactivity: {
            detect_on: "window",
            events: {
                onhover: { enable: true, mode: "repulse" },
                onclick: { enable: true, mode: "push" },
                resize: true
            },
            modes: {
                repulse: { distance: 200, duration: 0.4 },
                push: { quantity: 4 },
            }
        },
        detectRetina: true
    });


    // --- 2. 3D Kart Efektini Başlatma ---
    const cards = document.querySelectorAll('.project-card');
    if (cards.length > 0) {
        VanillaTilt.init(cards, {
            max: 15,
            speed: 400,
            glare: true,
            "max-glare": 0.2
        });
    }

    // --- YENİ BÖLÜM: Hakkımda Modal İşlevselliği ---
    const aboutButton = document.getElementById('about-button');
    const aboutOverlay = document.getElementById('about-overlay');
    const closeButton = document.querySelector('.close-button');

    // Açma fonksiyonu
    const openModal = (e) => {
        e.preventDefault(); // a etiketinin sayfa başına gitmesini engelle
        aboutOverlay.classList.add('visible');
    };

    // Kapatma fonksiyonu
    const closeModal = () => {
        aboutOverlay.classList.remove('visible');
    };

    // Olay dinleyicileri
    aboutButton.addEventListener('click', openModal);
    closeButton.addEventListener('click', closeModal);
    
    // Overlay'ın dışına tıklayınca kapat
    aboutOverlay.addEventListener('click', (e) => {
        // Eğer tıklanan eleman modal içeriği değil, overlay'ın kendisiyse kapat
        if (e.target === aboutOverlay) {
            closeModal();
        }
    });

    // --- YENİ BÖLÜM: Ampul ve Okçu Animasyonu ---
    const bulb = document.querySelector('.light-switch-container svg');
    const bulbContainer = document.querySelector('.light-switch-container');
    const bulbGlow = document.getElementById('bulb-glow');
    const lightRays = document.getElementById('light-rays');
    const filament = document.getElementById('filament');
    const shatteredPieces = document.getElementById('shattered-pieces');
    const archerContainer = document.getElementById('archer-container');
    const arrow = document.getElementById('arrow');
    const bow = document.getElementById('bow');
    const bowstring = document.getElementById('bowstring');
    const body = document.body;
    
    let isLightOn = false;
    let animationInProgress = false;
    
    // Ampule tıklama
    bulb.addEventListener('click', () => {
        if (animationInProgress || isLightOn) return;
        
        animationInProgress = true;
        isLightOn = true;
        
        // Işığı aç ve temayı değiştir
        body.classList.add('light-theme');
        bulbGlow.style.opacity = '0.8';
        lightRays.style.opacity = '0.5';
        
        // 1.5 saniye sonra okçuyu göster
        setTimeout(() => {
            archerContainer.classList.add('show');
            
            // Okçu göründükten 0.5 saniye sonra nişan al ve yayı çek
            setTimeout(() => {
                // Ok görünür ol
                arrow.style.opacity = '1';
                
                // Yayı çek
                bow.classList.add('pulling');
                bowstring.classList.add('pulling');
                
                // Yay tamamen çekildikten sonra oku fırlat
                setTimeout(() => {
                    // Animasyon sınıflarını kaldır
                    bow.classList.remove('pulling');
                    bowstring.classList.remove('pulling');
                    
                    // Oku fırlat
                    arrow.classList.add('shoot');
                    
                    // Ok ampule ulaştığında patlat
                    setTimeout(() => {
                        // Ampulü patlat
                        bulbGlow.style.opacity = '0';
                        lightRays.style.opacity = '0';
                        shatteredPieces.style.opacity = '1';
                        shatteredPieces.classList.add('explode');
                        
                        // Camı gizle
                        document.querySelector('#bulb ellipse[fill="url(#bulbGradient)"]').style.opacity = '0';
                        filament.style.opacity = '0';
                        
                        // Temayı eski haline döndür
                        body.classList.remove('light-theme');
                        isLightOn = false;
                        
                        // Okçuyu gizle
                        setTimeout(() => {
                            archerContainer.classList.remove('show');
                            
                            // Her şeyi sıfırla
                            setTimeout(() => {
                                shatteredPieces.style.opacity = '0';
                                shatteredPieces.classList.remove('explode');
                                document.querySelector('#bulb ellipse[fill="url(#bulbGradient)"]').style.opacity = '0.9';
                                filament.style.opacity = '0.7';
                                arrow.classList.remove('shoot');
                                arrow.style.opacity = '0';
                                animationInProgress = false;
                            }, 1000);
                        }, 500);
                    }, 800);
                }, 1000);
            }, 500);
        }, 1500);
    });

    console.log("Portfolyo sitesi, tüm efektler ve modal başarıyla yüklendi.");
});