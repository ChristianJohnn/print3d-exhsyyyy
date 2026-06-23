export default {
  async fetch(request) {
    return new Response(`<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>EXSHY3D</title>

<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700;800&display=swap" rel="stylesheet">

<style>
*{
margin:0;
padding:0;
box-sizing:border-box;
font-family:'Poppins',sans-serif;
scroll-behavior:smooth;
}

body{
background:#f5f7fa;
color:#333;
}

nav{
position:fixed;
top:0;
width:100%;
background:rgba(0,0,0,.8);
padding:15px 8%;
display:flex;
justify-content:space-between;
align-items:center;
z-index:1000;
}

.logo{
color:white;
font-size:1.8rem;
font-weight:800;
}

nav a{
color:white;
text-decoration:none;
margin-left:20px;
}

header{
height:100vh;
display:flex;
justify-content:center;
align-items:center;
text-align:center;
background:linear-gradient(135deg,#0077ff,#00d4ff);
color:white;
padding:20px;
}

.hero h1{
font-size:5rem;
}

.hero p{
margin:20px 0;
font-size:1.2rem;
}

.btn{
display:inline-block;
padding:15px 35px;
background:white;
color:#0077ff;
text-decoration:none;
border-radius:50px;
font-weight:bold;
}

section{
padding:90px 10%;
}

.title{
text-align:center;
font-size:2.5rem;
margin-bottom:40px;
color:#0077ff;
}

.cards{
display:grid;
grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
gap:20px;
}

.card{
background:white;
padding:25px;
border-radius:20px;
box-shadow:0 5px 15px rgba(0,0,0,.1);
}

.stats{
display:grid;
grid-template-columns:repeat(auto-fit,minmax(200px,1fr));
gap:20px;
}

.stat{
background:linear-gradient(135deg,#0077ff,#00d4ff);
color:white;
padding:30px;
text-align:center;
border-radius:20px;
}

.stat h2{
font-size:3rem;
}

.pricing{
display:grid;
grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
gap:20px;
}

.price-box{
background:white;
padding:30px;
text-align:center;
border-radius:20px;
box-shadow:0 5px 15px rgba(0,0,0,.1);
}

.price{
font-size:2rem;
font-weight:bold;
color:#0077ff;
}

.testimonial{
background:white;
padding:20px;
margin-bottom:20px;
border-radius:15px;
box-shadow:0 5px 15px rgba(0,0,0,.1);
}

form{
display:grid;
gap:15px;
}

input,textarea{
padding:15px;
border-radius:10px;
border:1px solid #ddd;
}

button{
padding:15px;
background:#0077ff;
color:white;
border:none;
border-radius:10px;
cursor:pointer;
}

.whatsapp{
position:fixed;
bottom:20px;
right:20px;
width:65px;
height:65px;
background:#25D366;
border-radius:50%;
display:flex;
align-items:center;
justify-content:center;
font-size:30px;
text-decoration:none;
color:white;
}

footer{
background:#020617;
color:white;
padding:20px;
text-align:center;
}

@media(max-width:768px){
.hero h1{
font-size:3rem;
}
nav{
flex-direction:column;
}
}
</style>
</head>

<body>

<nav>
<div class="logo">EXSHY3D</div>
<div>
<a href="#about">Tentang</a>
<a href="#service">Layanan</a>
<a href="#price">Harga</a>
<a href="#contact">Kontak</a>
</div>
</nav>

<header>
<div class="hero">
<h1>EXSHY3D</h1>
<p>Jasa 3D Printing Profesional</p>
<a class="btn" href="#contact">Pesan Sekarang</a>
</div>
</header>

<section id="about">
<h2 class="title">Apa Itu 3D Printing?</h2>
<div class="cards">
<div class="card">
<h3>Teknologi Modern</h3>
<p>3D Printing adalah proses pembuatan objek tiga dimensi dari model digital.</p>
</div>
<div class="card">
<h3>Custom Design</h3>
<p>Mendukung prototype, miniatur, sparepart dan berbagai kebutuhan industri.</p>
</div>
<div class="card">
<h3>Presisi Tinggi</h3>
<p>Hasil cetak detail dan dapat disesuaikan kebutuhan pelanggan.</p>
</div>
</div>
</section>

<section>
<h2 class="title">Statistik EXSHY3D</h2>
<div class="stats">
<div class="stat"><h2>100+</h2><p>Proyek</p></div>
<div class="stat"><h2>50+</h2><p>Pelanggan</p></div>
<div class="stat"><h2>24H</h2><p>Respon Cepat</p></div>
<div class="stat"><h2>99%</h2><p>Kepuasan</p></div>
</div>
</section>

<section id="service">
<h2 class="title">Layanan</h2>
<div class="cards">
<div class="card">Prototype Produk</div>
<div class="card">Miniatur</div>
<div class="card">Sparepart Custom</div>
<div class="card">Action Figure</div>
<div class="card">Aksesoris</div>
<div class="card">Desain 3D CAD</div>
</div>
</section>

<section id="price">
<h2 class="title">Daftar Harga</h2>
<div class="pricing">
<div class="price-box">
<h3>Mini</h3>
<div class="price">Rp20K+</div>
</div>

<div class="price-box">
<h3>Standar</h3>
<div class="price">Rp50K+</div>
</div>

<div class="price-box">
<h3>Premium</h3>
<div class="price">Custom</div>
</div>
</div>
</section>

<section>
<h2 class="title">Testimoni</h2>
<div class="testimonial">⭐⭐⭐⭐⭐ Hasil sangat rapi dan presisi.</div>
<div class="testimonial">⭐⭐⭐⭐⭐ Pelayanan cepat dan ramah.</div>
<div class="testimonial">⭐⭐⭐⭐⭐ Cocok untuk kebutuhan tugas dan industri.</div>
</section>

<section id="contact">
<h2 class="title">Hubungi Kami</h2>

<form onsubmit="event.preventDefault();window.open('https://wa.me/62882008928602?text='+encodeURIComponent(document.getElementById('pesan').value));">
<input type="text" placeholder="Nama">
<input type="email" placeholder="Email">
<textarea id="pesan" rows="5" placeholder="Tuliskan kebutuhan cetak 3D Anda"></textarea>
<button type="submit">Kirim ke WhatsApp</button>
</form>

<br>

<h3>WhatsApp</h3>
<p>0882008928602</p>

<br>

<h3>Email</h3>
<p>sanchaprasetya33@gmail.com</p>

<br>

<h3>Alamat</h3>
<p>
Perumahan Mutiara Hati Blok H10,<br>
Karangroto, Kota Semarang,<br>
Jawa Tengah
</p>

</section>

<footer>
© 2026 EXSHY3D - Jasa 3D Printing Profesional
</footer>

<a class="whatsapp" href="https://wa.me/62882008928602">💬</a>

</body>
</html>`, {
      headers: {
        "content-type": "text/html;charset=UTF-8"
      }
    });
  }
};