const canvas = document.getElementById('bloodCanvas');
const ctx = canvas.getContext('2d');
const unlockBtn = document.getElementById('unlockBtn');
const secretInput = document.getElementById('secretInput');
const mainFrame = document.getElementById('mainFrame');
const resultArea = document.getElementById('resultArea');
const bgm = document.getElementById('bgm');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// --- Efek Tetesan Darah ---
let drops = [];
function createDrop() {
    return {
        x: Math.random() * canvas.width,
        y: Math.random() * -canvas.height,
        speed: Math.random() * 3 + 1,
        size: Math.random() * 2 + 1
    };
}

for(let i=0; i<60; i++) drops.push(createDrop());

function drawDrip() {
    ctx.clearRect(0,0, canvas.width, canvas.height);
    ctx.fillStyle = '#8b0000';
    drops.forEach(d => {
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.size, 0, Math.PI*2);
        ctx.fill();
        d.y += d.speed;
        if(d.y > canvas.height) d.y = -10;
    });
    requestAnimationFrame(drawDrip);
}
drawDrip();

// --- Logika Akses ---
const messageText = `Hai Ildha,

Happy B’day ya. Semoga tahun ini bener-bener jadi titik yang lebih baik buat kamu.

Aku tahu akhir-akhir ini kamu banyak kepikiran, entah soal perasaan, soal seseorang yang susah kamu lupain, atau hal-hal yang kamu simpan sendiri. Dan meskipun kamu suka hal-hal dark, vibe mafia, warna merah darah sama hitam… aku tetap tahu kalau di balik itu semua kamu punya hati yang lembut banget. Kadang terlalu lembut sampai gampang luka kalau sayang sama orang yang salah.

eaaaaaa....

Tapi jujur, aku ngeliat kamu sebagai orang yang kuat. Mungkin kamu sendiri nggak terlalu sadar karena kamu lagi capek, tapi dari luar kelihatan banget kalau kamu selalu bisa bangkit meskipun jatuh berkali-kali.

Dulu kita sering ketemu cuma gara-gara OSIS atau karena kamu sering ikut nongkrong kalau aku lagi sama elijut lejot/ my ex waktu itu. Tapi lucunya, setelah putus malah kita kadang saling cerita. Dan aku senang banget bisa tetap terhubung sama kamu sampai sekarang.

Di hari ulang tahunmu ini, aku cuma pengin kamu tahu satu hal: Kamu nggak sendirian. Kamu nggak harus pura-pura kuat terus. Kalau kamu lagi capek atau butuh tempat buat cerita, call me ajaaa wkwwkwkwk

Semoga tahun ini bikin kamu lebih tenang, lebih bahagia, dan lebih sayang sama diri kamu sendiri.

Happy B’day, Ildha. Tetap jadi kamu, dengan vibe gelapmu yang khas, tapi tetap dengan hati baikmu yang bikin kamu beda.`;

function typeWriter(text, element, speed) {
    let i = 0;
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
            // Auto scroll down saat mengetik
            document.querySelector('.letter-container').scrollTop = document.querySelector('.letter-container').scrollHeight;
        }
    }
    type();
}

unlockBtn.addEventListener('click', () => {
    const code = secretInput.value.toLowerCase();
    
    if(code === "princess ildha") {
        bgm.play();
        mainFrame.style.borderColor = "#8b0000"; 
        mainFrame.style.width = "95%"; // Melebar sedikit untuk membaca
        document.querySelector('.input-area').style.display = 'none';
        document.querySelector('.subtitle').style.display = 'none';
        document.querySelector('.glitch').innerHTML = "ACCESS GRANTED";
        resultArea.classList.remove('hidden');
        
        // Memulai efek mengetik
        typeWriter(messageText, document.getElementById('personalNote'), 40);
        
    } else {
        // Logika Gagal (Sama seperti sebelumnya)
        mainFrame.innerHTML = `
            <h1 style="color:yellow">⛔ ACCESS DENIED</h1>
            <p>YOU ARE NOT THE QUEEN.</p>
            <p>Tracing IP Address...</p>
        `;
        mainFrame.classList.add('blocked');
        setTimeout(() => {
            window.location.href = "https://wa.me/6283867510865?text=I%20forgot%20the%20secret%20code%20for%20the%20Queen.";
        }, 4000);
    }
});