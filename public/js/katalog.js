
// =====================================
// MENGAMBIL ELEMEN HTML
// =====================================

const daftarBuku = document.getElementById('daftarBuku');
const jumlahBuku = document.getElementById('jumlahBuku');
const pesanBuku = document.getElementById('pesanBuku');
const searchBuku = document.getElementById('searchBuku');

let semuaBuku = [];


// =====================================
// DAFTAR FOTO SAMPUL BUKU
// =====================================

const fotoBuku = {
    'Belajar PHP Dasar': 'images/buku/belajar-php-dasar.jpg',
    'Pemrograman Python': 'images/buku/pemrograman-python.jpg',
    'Algoritma dan Struktur Data': 'images/buku/algoritma-struktur-data.jpg',
    'Dasar Pemrograman Java': 'images/buku/dasar-pemrograman-java.jpg',
    'Laskar Pelangi': 'images/buku/laskar-pelangi.jpg',
    'Bumi': 'images/buku/bumi.jpg',
    'Teknologi Masa Depan': 'images/buku/teknologi-masa-depan.jpg',
    'Kecerdasan Buatan': 'images/buku/kecerdasan-buatan.jpg',
    'Jaringan Komputer': 'images/buku/jaringan-komputer.jpg'
};


// =====================================
// MENGAMANKAN TEKS
// =====================================

function escapeHTML(teks) {
    return String(teks ?? '').replace(/[&<>"']/g, function (huruf) {
        const karakter = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };

        return karakter[huruf];
    });
}


// =====================================
// FORMAT HARGA RUPIAH
// =====================================

function formatRupiah(harga) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0
    }).format(Number(harga) || 0);
}


// =====================================
// MENAMPILKAN KARTU BUKU
// =====================================

function tampilkanBuku(dataBuku) {

    daftarBuku.innerHTML = '';

    jumlahBuku.textContent =
        `${dataBuku.length} buku ditemukan`;

    if (dataBuku.length === 0) {
        pesanBuku.textContent = 'Buku tidak ditemukan.';
        pesanBuku.style.display = 'block';
        return;
    }

    pesanBuku.style.display = 'none';

    dataBuku.forEach(function (buku) {

        const kartu = document.createElement('div');
        kartu.className = 'col-md-6 col-lg-4 col-xl-3';

        const judul = String(buku.title || '');
        const gambar = fotoBuku[judul] || '';

        kartu.innerHTML = `
            <div class="catalog-card">

                <!-- Foto Sampul Buku -->
                <div class="book-cover">

                    <img
                        class="book-cover-image"
                        src="${escapeHTML(gambar)}"
                        alt="Sampul ${escapeHTML(judul)}"
                    >

                    <div class="book-cover-fallback">
                        <span>📖</span>
                        <h3>${escapeHTML(judul)}</h3>
                        <small>BOOK COLLECTION</small>
                    </div>

                </div>

                <!-- Informasi Buku -->
                <div class="catalog-info">

                    <p class="book-author">
                        ${escapeHTML(buku.author)}
                    </p>

                    <h5>
                        ${escapeHTML(judul)}
                    </h5>

                    <!-- Harga dan Stok -->
                    <div class="book-bottom">

                        <div>
                            <span class="price-label">
                                Harga
                            </span>

                            <div class="catalog-price">
                                ${formatRupiah(buku.price)}
                            </div>
                        </div>

                        <span class="stock-badge">
                            Stok: ${escapeHTML(buku.stock)}
                        </span>

                    </div>

                </div>

            </div>
        `;

        // Jika foto tidak ditemukan, tampilkan sampul cadangan
        const gambarElement = kartu.querySelector('.book-cover-image');
        const fallback = kartu.querySelector('.book-cover-fallback');

        gambarElement.addEventListener('error', function () {
            gambarElement.style.display = 'none';
            fallback.style.display = 'flex';
        });

        if (!gambar) {
            gambarElement.style.display = 'none';
            fallback.style.display = 'flex';
        } else {
            fallback.style.display = 'none';
        }

        daftarBuku.appendChild(kartu);

    });
}


// =====================================
// MENGAMBIL DATA DARI API
// =====================================

async function ambilDataBuku() {

    try {

        pesanBuku.textContent =
            'Sedang mengambil data buku...';

        pesanBuku.style.display = 'block';

        const response = await fetch('/products');

        if (!response.ok) {
            throw new Error('Gagal mengambil data dari server.');
        }

        const hasil = await response.json();

        semuaBuku = hasil.data || [];

        tampilkanBuku(semuaBuku);

    } catch (error) {

        console.error('Kesalahan:', error);

        jumlahBuku.textContent =
            'Data buku belum tersedia';

        pesanBuku.textContent =
            'Gagal memuat buku. Pastikan server backend sedang berjalan.';

        pesanBuku.style.display = 'block';

    }

}


// =====================================
// FITUR PENCARIAN BUKU
// =====================================

searchBuku.addEventListener('input', function () {

    const kataKunci =
        searchBuku.value.toLowerCase();

    const hasilPencarian = semuaBuku.filter(function (buku) {

        const judul =
            String(buku.title || '').toLowerCase();

        const penulis =
            String(buku.author || '').toLowerCase();

        return judul.includes(kataKunci) ||
               penulis.includes(kataKunci);

    });

    tampilkanBuku(hasilPencarian);

});


// =====================================
// JALANKAN SAAT HALAMAN DIBUKA
// =====================================

ambilDataBuku();
