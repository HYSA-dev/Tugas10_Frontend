import {
  fetchPaginatedProducts,
  createProductTransaction,
  updateProductById,
  deleteProductById
} from './api_service.js';

let currentPage = 1;
const perPage = 5;
let currentSearch = '';
let currentItems = [];

const tbodyEl = document.getElementById('admin-tbody');
const createFormEl = document.getElementById('admin-create-form');
const editModalEl = document.getElementById('edit-modal');
const editFormEl = document.getElementById('admin-edit-form');
const feedbackEl = document.getElementById('admin-feedback');
const pageInfoEl = document.getElementById('admin-page-info');
const btnPrev = document.getElementById('admin-btn-prev');
const btnNext = document.getElementById('admin-btn-next');

// 1. READ: Render Tabel & Statistik Dashboard
const loadAdminTable = () => {
  fetchPaginatedProducts(currentPage, perPage, currentSearch)
    .then((envelope) => {
      currentItems = envelope.data || [];
      const meta = envelope.pagination;
      tbodyEl.innerHTML = '';

      if (currentItems.length === 0) {
        tbodyEl.innerHTML = '<tr><td colspan="5">Tidak ada data produk ditemukan.</td></tr>';
      } else {
        currentItems.forEach((item) => {
          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td>#${item.id}</td>
            <td>${item.name}</td>
            <td><span class="badge">${item.category || 'Umum'}</span></td>
            <td>Rp ${Number(item.price).toLocaleString('id-ID')}</td>
            <td>
              <button type="button" class="btn-edit" data-id="${item.id}">Edit</button>
              <button type="button" class="btn-del" data-id="${item.id}">Hapus</button>
            </td>
          `;
          tbodyEl.appendChild(tr);
        });
      }

      if (meta) {
        const uniqueCats = new Set(currentItems.map((i) => i.category).filter(Boolean));
        document.getElementById('stat-total-items').textContent = meta.total_items;
        document.getElementById('stat-total-categories').textContent = uniqueCats.size;
        document.getElementById('stat-active-page').textContent = `${meta.current_page} / ${meta.total_pages || 1}`;

        pageInfoEl.textContent = `Halaman ${meta.current_page} dari ${meta.total_pages || 1} (Total: ${meta.total_items} item)`;
        btnPrev.disabled = meta.current_page <= 1;
        btnNext.disabled = meta.current_page >= meta.total_pages;
      }
    })
    .catch((err) => {
      tbodyEl.innerHTML = `<tr><td colspan="5" style="color:red;">Gagal terhubung ke API: ${err.message}</td></tr>`;
    });
};

// 2. CREATE (POST)
createFormEl.addEventListener('submit', (e) => {
  e.preventDefault();
  const payload = {
    category_name: document.getElementById('category_name').value.trim(),
    product_name: document.getElementById('product_name').value.trim(),
    price: Number(document.getElementById('price').value)
  };

  createProductTransaction(payload)
    .then((res) => {
      feedbackEl.style.color = '#15803d';
      feedbackEl.textContent = `✓ ${res.message} (ID #${res.data.id})`;
      createFormEl.reset();
      currentPage = 1;
      loadAdminTable();
    })
    .catch((err) => {
      feedbackEl.style.color = '#dc2626';
      feedbackEl.textContent = `X Error: ${err.message}`;
    });
});

// 3. EVENT DELEGATION: Tombol Edit (Buka Modal) & Tombol Hapus (DELETE)
tbodyEl.addEventListener('click', (e) => {
  const id = Number(e.target.getAttribute('data-id'));

  if (e.target.classList.contains('btn-edit')) {
    const item = currentItems.find((p) => p.id === id);
    if (item) {
      document.getElementById('edit-id').value = item.id;
      document.getElementById('edit-id-label').textContent = item.id;
      document.getElementById('edit-category').value = item.category || '';
      document.getElementById('edit-name').value = item.name;
      document.getElementById('edit-price').value = item.price;
      editModalEl.classList.add('open');
    }
  }

  if (e.target.classList.contains('btn-del')) {
    if (confirm(`Yakin ingin menghapus produk ID #${id}?`)) {
      deleteProductById(id)
        .then((res) => {
          feedbackEl.style.color = '#15803d';
          feedbackEl.textContent = `✓ ${res.message}`;
          loadAdminTable();
        })
        .catch((err) => alert(err.message));
    }
  }
});

// 4. UPDATE (PUT)
editFormEl.addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('edit-id').value;
  const payload = {
    category_name: document.getElementById('edit-category').value.trim(),
    product_name: document.getElementById('edit-name').value.trim(),
    price: Number(document.getElementById('edit-price').value)
  };

  updateProductById(id, payload)
    .then((res) => {
      editModalEl.classList.remove('open');
      feedbackEl.style.color = '#15803d';
      feedbackEl.textContent = `✓ ${res.message}`;
      loadAdminTable();
    })
    .catch((err) => alert(err.message));
});

document.getElementById('btn-cancel-edit').addEventListener('click', () => {
  editModalEl.classList.remove('open');
});

// 5. SEARCH & PAGINATION
document.getElementById('admin-btn-search').addEventListener('click', () => {
  currentSearch = document.getElementById('admin-search-input').value;
  currentPage = 1;
  loadAdminTable();
});

document.getElementById('admin-btn-reset').addEventListener('click', () => {
  document.getElementById('admin-search-input').value = '';
  currentSearch = '';
  currentPage = 1;
  loadAdminTable();
});

btnPrev.addEventListener('click', () => {
  if (currentPage > 1) {
    currentPage--;
    loadAdminTable();
  }
});

btnNext.addEventListener('click', () => {
  currentPage++;
  loadAdminTable();
});

document.addEventListener('DOMContentLoaded', loadAdminTable);    