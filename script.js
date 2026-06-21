const pages = {

home:`

<h2>Selamat Datang</h2>

<p>
Halaman ini dibuat untuk pengumpulan tugas
Algoritma Pemrograman.
</p>
`,

t1:`
<span class="badge">TUGAS 1</span>
<h2>Pertemuan 4</h2>
<p>
Kerjakan Soal dibawah ini
1. Berikan contoh algoritma di kehidupan sehari hari dengan studi kasus dibawah ini:
 a. Mengambil uang di ATM
 b. Membuat kopi yang rasa manis dan pahitnya pas 
 c. Menghitung nilai y dari persamaan y = 3x + 6
2. Apa yang dimaksud dengan algoritma dan program?
3. Suatu algoritma terdiri dari tiga struktur dasar, yaitu sekuensial, pemilihan, dan perulangan. Jelaskan masing-masing!
4. Uraikan fungsi dari Bahasa pemrograman yg anda ketahui !

Jawaban diberi NAMA_KELAS dan di taruk didrive masing2 Mhs (Open Acces) dan Linknya dikirim diForum ini (Komentar)
</p>

<a href="https://docs.google.com/document/d/1cyhaCkBNXgUYo1wNZLRRXGVDHZxLZlUakh9BrcxVxsU/edit?usp=drivesdk"
target="_blank"
class="btn">

Buka Tugas

</a>
`,

t2:`
<span class="badge">TUGAS 2</span>

<h2>Pertemuan 5</h2>

<p>
POST TEST

1. Jelaskan perbedaan jenis tipe data primitif dan non-primitif!
2. Perhatikan penulisan variabel dibawah ini:
Int 5angka;
String               nama               siswa;
Int static;
Penulisan variable diatas adalah salah, uraikan apa saja kesalahan yang terdapat pada penulisan diatas!
3. Berikan contoh bagaimana cara mendeklarasikan tipe data array!
4. Sebutkan dan uraikan operator artimatika dalam pemrograman bahasa java!
5. Berikan contoh implementasi operator pembagian dengan menggunakan Bahasa java!

Jawaban diberi NAMA_KELAS dan di taruk didrive masing2 Mhs (Open Acces) dan Linknya dikirim diForum ini (Komentar)
</p>

<a href="https://drive.google.com/file/d/1ciPjqm2O9Gbw3EVi8fkB6a6DBq8HtkYi/view?usp=sharing"
target="_blank"
class="btn">

Buka Tugas

</a>
`,

t3:`
<span class="badge">TUGAS 3</span>

<h2>Pertemuan 9</h2>

<p>
Pre Test
Struktur Algoritma Pemrograman Sekuensial

1. Apa yang anda ketahui tentang instruksi pada algoritma ?
2. Apa yang dimaksud dengan struktur algoritma sekuensial?
3. Bagaimana karakteristik dari struktur sekuensial?
4. Berikan contoh sederhana penggunaan struktur sekuensial!
</p>

<a href="https://drive.google.com/file/d/1PmrUWRPbC3m4BcxmEZhrz9kndTJFPsNp/view?usp=drive_link"
target="_blank"
class="btn">

Buka Tugas

</a>
`,

t4:`
<span class="badge">TUGAS 4</span>

<h2>Pertemuan 10</h2>

<p>
Buatlah Algoritma Skuensial dari sebuah kasus, Terdiri dari Flowchart, Psodocode/Diskripsi Program dan Programnya (bebas pakai bahasa pemrograman apa saja.
Dikumpulkan minggu depan pada waktu pertemuan (Kelas) langsung dari laptop masing2, boleh dititipkan ke Laptop temannya
</p>

<a href="https://drive.google.com/file/d/1c6ANsUjiHHlOTy7iRxJau7Ygy7Fs8JmO/view?usp=sharing"
target="_blank"
class="btn">

Buka Tugas

</a>
`,

t5:`
<span class="badge">TUGAS 5</span>

<h2>Pertemuan 11</h2>

<p>
Buatlah Program yang terdiri dari :
- Perulangan Struktur For
- Perulangan Struktur While
- Perulangan Struktur Do-While
- Perulangan Bersarang (Nested Loop)
menggunakan bahasa pemrograman yang kalian bisa (Bebas)
Hasil kerjaannya dikumpulkan waktu UAS.
Bisa dijadikan satu dengan tugas sebelumnya.

Note : Nilai + Jika diletakkan di github (Online) 
</p>

<a href="https://drive.google.com/file/d/157Pu5zDnMJ4hFMXv4AqT1ic5KzMThwjb/view?usp=sharing"
target="_blank"
class="btn">

Buka Tugas

</a>
`,

t6:`
<span class="badge">TUGAS 6</span>

<h2>Pertemuan 13</h2>

<p>
Pre Test

1. Apa yang dimaksut dengan array?
2. Jelaskan yang dimaksut dengan aray 1 dimensi?
3. Bagaimana cara mendeklarasikan array?
4. Tipe data apa yang digunakan untuk mendeklarasikan array?
5. Sebutkan macam-macam array yang kamu ketahui?
</p>

<a href="https://drive.google.com/file/d/13ml22YnKQSWTyHdigTusO8NqiRclO5RS/view?usp=drive_link"
target="_blank"
class="btn">

Buka Tugas

</a>
`

};

function showPage(page,btn){

document.getElementById("content").innerHTML =
pages[page];

document
.querySelectorAll(".tabs button")
.forEach(b=>b.classList.remove("active"));

btn.classList.add("active");

}