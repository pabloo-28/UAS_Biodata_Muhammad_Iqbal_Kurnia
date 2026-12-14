const $ = (s) => document.querySelector(s); // singkatan agar kode lebih pendek

// 1. Tombol kalender tanggal lahir dan umur otomatis
let lahir = new Date(2008, 2, 28); // tahun, bulan (0 = Januari), tanggal
const pilih = $("#pilih-tgl");

// ubah Date menjadi teks "YYYY-MM-DD" (format input kalender)
const keTeks = (d) =>
  [d.getFullYear(), d.getMonth() + 1, d.getDate()]
    .map((n) => String(n).padStart(2, "0"))
    .join("-");

function tampilTanggal() {
  $("#tgl-lahir").textContent = lahir.toLocaleDateString("id-ID", {
    dateStyle: "long",
  });
}
pilih.value = keTeks(lahir);
pilih.max = keTeks(new Date()); // tanggal masa depan tidak bisa dipilih
tampilTanggal();

// buka kalender saat tombol diklik
pilih.onclick = () => {
  try {
    pilih.showPicker();
  } catch {
    // browser lama: kalender bawaan input tetap dipakai
  }
};

// tanggal diganti: perbarui teks tombol dan umur
pilih.onchange = () => {
  if (!pilih.value || pilih.value > pilih.max) return;
  const [t, b, h] = pilih.value.split("-").map(Number);
  lahir = new Date(t, b - 1, h);
  tampilTanggal();
  tampilUmur();
};

function tampilUmur() {
  const kini = new Date();
  let tahun = kini.getFullYear() - lahir.getFullYear();
  let bulan = kini.getMonth() - lahir.getMonth();
  let hari = kini.getDate() - lahir.getDate();

  if (hari < 0) {
    // pinjam 1 bulan
    bulan--;
    const hariBulanLalu = new Date(
      kini.getFullYear(),
      kini.getMonth(),
      0,
    ).getDate();
    hari = kini.getDate() + Math.max(hariBulanLalu - lahir.getDate(), 0);
  }
  if (bulan < 0) {
    // pinjam 1 tahun
    tahun--;
    bulan += 12;
  }

  $("#umur").textContent = `${tahun} tahun ${bulan} bulan ${hari} hari`;
}
tampilUmur();
setInterval(tampilUmur, 60000);

// 2. Jam dan tanggal hari ini di header, diperbarui tiap detik
const tampilJam = () =>
  ($("#jam").textContent = new Date().toLocaleString("id-ID", {
    dateStyle: "full",
    timeStyle: "medium",
  }));
tampilJam();
setInterval(tampilJam, 1000);

// 3. Tombol mode terang/gelap: menambah atau menghapus class "dark" pada body
$("#tema").onclick = () => {
  const gelap = document.body.classList.toggle("dark");
  $("#tema").textContent = gelap ? "Mode terang" : "Mode gelap";
};

// 4. Accordion riwayat pendidikan: klik judul untuk membuka/menutup detail
for (const tombol of document.querySelectorAll(".timeline button")) {
  tombol.onclick = () => tombol.parentElement.classList.toggle("open");
}

// 5. Keahlian: disimpan di array, ditampilkan dengan perulangan for
const skills = [
  "Computer Networking",
  "Microsoft Office",
  "Teamwork",
  "Problem Solving",
];
let html = "";
for (const s of skills) html += `<li>${s}</li>`;
$("#skills").innerHTML = html;

// 6. Validasi form: cek kolom kosong dan format email, pesan error tampil di bawah kolom
const form = $("form");
form.onsubmit = (e) => {
  e.preventDefault();
  let valid = true;
  for (const f of form.querySelectorAll("input, textarea")) {
    let pesan = "";
    if (!f.value.trim()) pesan = "Kolom ini wajib diisi.";
    else if (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value))
      pesan = "Format email belum benar, contoh: nama@email.com";
    f.nextElementSibling.textContent = pesan;
    if (pesan) valid = false;
  }
  if (valid) {
    alert("Terima kasih, pesan terkirim!");
    form.reset();
  }
};

// 7. Tombol "Kembali ke atas": muncul setelah menggulir 300px
window.onscroll = () => $("#atas").classList.toggle("show", scrollY > 300);
$("#atas").onclick = () => scrollTo({ top: 0, behavior: "smooth" });
