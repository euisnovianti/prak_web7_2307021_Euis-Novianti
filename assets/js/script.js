// Tunggu halaman HTML
document.addEventListener('DOMContentLoaded', () => {

    // 1. Data produk (Array of Objects)
    const products = [
        {
            id: 1,
            nama: "Risol",
            harga: 25000,
            stok: 20
        },
        {
            id: 2,
            nama: "Boba",
            harga: 10000,
            stok: 23
        },
        {
            id: 3,
            nama: "Dimsum Mentai",
            harga: 25000,
            stok: 25
        }
    ];

    // elemen container dari HTML ("product list")
    const productContainer = document.getElementById('product list');

    // fungsi menampilkan produk
    function renderProducts() {

        productContainer.innerHTML = '';

        // Loop produk
        products.forEach(product => {
            const productDiv = document.createElement('div');
            productDiv.className = 'product'; 
            
            // kartu produk
            productDiv.innerHTML = `
                <h3>${product.nama}</h3>
                <p>Harga: Rp ${product.harga}</p>
                
                <p>Stok: <span id="stok-${product.id}">${product.stok}</span></p>
                
                <button class="btn-tambah" data-id="${product.id}">Tambah</button>
                <button class="btn-kurangi" data-id="${product.id}">Kurangi</button>
            `;

            productContainer.appendChild(productDiv);
        });
    }

    // Event Listener untuk tombol
    productContainer.addEventListener('click', (event) => {

        const productId = event.target.dataset.id;
        
        // Jika diklik bukan tombol (tidak punya data-id)
        if (!productId) {
            return;
        }

        // Cari produk
        const product = products.find(p => p.id === parseInt(productId));

        // Cek tombol
        if (event.target.classList.contains('btn-tambah')) {
            // tombol "Tambah"
            product.stok++;
        } else if (event.target.classList.contains('btn-kurangi')) {
            //  tombol "Kurangi"
            if (product.stok > 0) {
                product.stok--;
            } else {
                // Tampilkan jika stok sudah 0 (sesuai gambar)
                alert('Stok sudah habis!');
            }
        }

        // tampilan untuk stok produk
        const stokElement = document.getElementById(`stok-${product.id}`);
        if (stokElement) {
            stokElement.textContent = product.stok;
        }
    });

    //  fungsi renderProducts() saat halaman pertama kali dimuat
    renderProducts();
});