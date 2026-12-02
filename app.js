function bagiKelompok(nama, jumlah, acak = Math.random) {
  if (!Number.isInteger(jumlah) || jumlah < 1 || jumlah > nama.length) {
    throw new RangeError('Jumlah kelompok harus antara 1 dan jumlah siswa.');
  }
  const urutan = [...nama];
  for (let i = urutan.length - 1; i > 0; i--) {
    const j = Math.floor(acak() * (i + 1));
    [urutan[i], urutan[j]] = [urutan[j], urutan[i]];
  }
  const kelompok = Array.from({ length: jumlah }, () => []);
  urutan.forEach((siswa, i) => kelompok[i % jumlah].push(siswa));
  return kelompok;
}

const form = document.querySelector('#form');
const statusHasil = document.querySelector('#status');
const hasil = document.querySelector('#result');
const cetak = document.querySelector('#print');

form.addEventListener('input', () => {
  hasil.replaceChildren();
  statusHasil.textContent = '';
  cetak.hidden = true;
});
form.addEventListener('submit', event => {
  event.preventDefault();
  const nama = document.querySelector('#names').value.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  const jumlah = document.querySelector('#count').valueAsNumber;
  if (!nama.length || jumlah > nama.length) {
    statusHasil.textContent = nama.length ? 'Kurangi jumlah kelompok agar setiap kelompok mendapat anggota.' : 'Masukkan minimal satu nama.';
    return;
  }
  hasil.replaceChildren();
  bagiKelompok(nama, jumlah).forEach((anggota, i) => {
    const bagian = document.createElement('section');
    const judul = document.createElement('h2');
    judul.textContent = 'Kelompok ' + (i + 1);
    const daftar = document.createElement('ol');
    anggota.forEach(siswa => {
      const item = document.createElement('li');
      item.textContent = siswa;
      daftar.append(item);
    });
    bagian.append(judul, daftar);
    hasil.append(bagian);
  });
  statusHasil.textContent = nama.length + ' siswa terbagi dalam ' + jumlah + ' kelompok.';
  cetak.hidden = false;
});
cetak.addEventListener('click', () => window.print());
