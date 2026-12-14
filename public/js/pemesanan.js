
const formPemesanan = document.getElementById('formPemesanan');
const customerId = document.getElementById('customerId');
const namaBuku = document.getElementById('namaBuku');
const jumlah = document.getElementById('jumlah');
const totalHarga = document.getElementById('totalHarga');

let semuaBuku = [];

function formatRupiah(angka) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0
    }).format(angka);
}

// Mengambil buku dari database
async function ambilDataBuku() {
    try {
        const response = await fetch('/products');

        if (!response.ok) {
            throw new Error('Gagal mengambil data buku');
        }

        const hasil = await response.json();
        semuaBuku = hasil.data || [];

        namaBuku.innerHTML =
            '<option value="">Pilih buku yang ingin dipesan</option>';

        semuaBuku.forEach(buku => {
            const option = document.createElement('option');

            option.value = buku.book_id;
            option.textContent =
                `${buku.title} - ${formatRupiah(Number(buku.price))} (Stok: ${buku.stock})`;

            namaBuku.appendChild(option);
        });

    } catch (error) {
        console.error(error);

        Swal.fire({
            icon: 'error',
            title: 'Gagal!',
            text: 'Data buku tidak berhasil dimuat.'
        });
    }
}

// Menghitung total harga
function hitungTotal() {
    const buku = semuaBuku.find(
        item => item.book_id === Number(namaBuku.value)
    );

    const jumlahBuku = Number(jumlah.value);

    if (!buku || jumlahBuku < 1 || !Number.isInteger(jumlahBuku)) {
        totalHarga.textContent = formatRupiah(0);
        return;
    }

    totalHarga.textContent = formatRupiah(
        Number(buku.price) * jumlahBuku
    );
}

namaBuku.addEventListener('change', hitungTotal);
jumlah.addEventListener('input', hitungTotal);

// Pop-up konfirmasi pemesanan
formPemesanan.addEventListener('submit', function(event) {
    event.preventDefault();

    const buku = semuaBuku.find(
        item => item.book_id === Number(namaBuku.value)
    );

    const idPelanggan = Number(customerId.value);
    const jumlahBuku = Number(jumlah.value);

    if (!buku) {
        Swal.fire({
            icon: 'warning',
            title: 'Pilih Buku!',
            text: 'Silakan pilih buku terlebih dahulu.'
        });
        return;
    }

    if (!Number.isInteger(idPelanggan) || idPelanggan < 1) {
        Swal.fire({
            icon: 'warning',
            title: 'ID Pelanggan Tidak Valid',
            text: 'Masukkan ID pelanggan yang benar.'
        });
        return;
    }

    if (!Number.isInteger(jumlahBuku) || jumlahBuku < 1) {
        Swal.fire({
            icon: 'warning',
            title: 'Jumlah Tidak Valid',
            text: 'Masukkan jumlah buku minimal 1.'
        });
        return;
    }

    if (jumlahBuku > buku.stock) {
        Swal.fire({
            icon: 'warning',
            title: 'Stok Tidak Cukup',
            text: `Stok buku yang tersedia hanya ${buku.stock}.`
        });
        return;
    }

    const total = Number(buku.price) * jumlahBuku;

    Swal.fire({
        icon: 'info',
        title: 'Konfirmasi Pesanan',
        html: `
            <p><b>Buku:</b> ${buku.title}</p>
            <p><b>Jumlah:</b> ${jumlahBuku}</p>
            <p><b>Total:</b> ${formatRupiah(total)}</p>
            <p>Apakah kamu yakin ingin melanjutkan?</p>
        `,
        showCancelButton: true,
        confirmButtonText: 'Ya, Lanjutkan',
        cancelButtonText: 'Batal',
        confirmButtonColor: '#8d6945'
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire({
                icon: 'success',
                title: 'Konfirmasi Berhasil!',
                text: 'Data pemesanan sudah divalidasi. Transaksi belum disimpan ke database.',
                confirmButtonColor: '#8d6945'
            });
        }
    });
});

// Jalankan saat halaman dibuka
ambilDataBuku();
