const API_BASE_URL = 'http://127.0.0.1:5000/api/v1';

// 1. HTTP GET (Modul Backend 7): Ambil Produk Berelasi dengan Pagination & Search
export const fetchPaginatedProducts = (page = 1, perPage = 5, search = '') => {
  const params = new URLSearchParams({
    page: page,
    per_page: perPage,
    search: search.trim()
  });

  return fetch(`${API_BASE_URL}/advanced/products?${params.toString()}`, {
    method: 'GET',
    headers: { 'Accept': 'application/json' }
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP Error! Status: ${response.status}`);
      }
      return response.json(); // Mengembalikan { status, data, pagination }
    });
};

// 2. HTTP POST (Modul Backend 7): Transaksi Atomik Multi-Tabel (Kategori + Produk)
export const createProductTransaction = (transactionPayload) => {
  return fetch(`${API_BASE_URL}/advanced/products/transaction-demo`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(transactionPayload) // Serialisasi objek JS ke JSON string
  })
    .then((response) => {
      if (!response.ok) {
        // Ekstrak pesan error validasi (400) atau rollback transaksi (500) dari backend
        return response.json().then((errBody) => {
          throw new Error(errBody.message || `Gagal menyimpan (Status: ${response.status})`);
        });
      }
      return response.json(); // Mengembalikan { status, message, data }
    });
};

// 3. HTTP DELETE (Modul Backend 6): Hapus Produk Berdasarkan ID
export const deleteProductById = (productId) => {
  return fetch(`${API_BASE_URL}/advanced/products/${productId}`, {
    method: 'DELETE',
    headers: { 'Accept': 'application/json' }
  })
    .then((response) => {
      if (!response.ok) {
        return response.json().then((errBody) => {
          throw new Error(errBody.message || `Gagal menghapus! Status: ${response.status}`);
        });
      }
      return response.json();
    });
};

// 4. HTTP PUT (Update): Edit Data Produk & Relasi Kategori
export const updateProductById = (productId, updatePayload) => {
  return fetch(`${API_BASE_URL}/advanced/products/${productId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(updatePayload)
  })
    .then((response) => {
      if (!response.ok) {
        return response.json().then((errBody) => {
          throw new Error(errBody.message || `Gagal memperbarui! Status: ${response.status}`);
        });
      }
      return response.json();
    });
};