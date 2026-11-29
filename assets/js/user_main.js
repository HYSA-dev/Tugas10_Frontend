import { fetchPaginatedProducts } from './api_service.js';

let currentPage = 1;
const perPage = 6;
let currentSearch = '';
let loadedItems = [];

const gridEl = document.getElementById('catalog-grid');
const pageInfoEl = document.getElementById('user-page-info');
const btnPrev = document.getElementById('user-btn-prev');
const btnNext = document.getElementById('user-btn-next');
const detailModal = document.getElementById('detail-modal');

const renderUserCatalog = () => {
  fetchPaginatedProducts(currentPage, perPage, currentSearch)
    .then((envelope) => {
      loadedItems = envelope.data || [];
      const meta = envelope.pagination;
      gridEl.innerHTML = '';

      if (loadedItems.length === 0) {
        gridEl.innerHTML = '<div class="card" style="grid-column: 1/-1;">Produk tidak ditemukan.</div>';
      } else {
        loadedItems.forEach((item) => {
          const card = document.createElement('article');
          card.className = 'product-card';
          card.innerHTML = `
            <div>
              <span class="badge">${item.category || 'Umum'}</span>
              <h3 style="margin-top: 8px;">${item.name}</h3>
            </div>
            <div>
              <p class="product-price">Rp ${Number(item.price).toLocaleString('id-ID')}</p>
              <button type="button" class="btn-detail" data-id="${item.id}" style="width: 100%; margin-top: 10px;">
                Lihat Detail
              </button>
            </div>
          `;
          gridEl.appendChild(card);
        });
      }

      if (meta) {
        pageInfoEl.textContent = `Halaman ${meta.current_page} dari ${meta.total_pages || 1} (Total: ${meta.total_items} produk)`;
        btnPrev.disabled = meta.current_page <= 1;
        btnNext.disabled = meta.current_page >= meta.total_pages;
      }
    })
    .catch((err) => {
      gridEl.innerHTML = `<div class="card" style="grid-column: 1/-1; color: red;">Gagal terhubung ke API: ${err.message}</div>`;
    });
};

// Event Delegation untuk Modal Detail Produk
gridEl.addEventListener('click', (e) => {
  if (e.target.classList.contains('btn-detail')) {
    const id = Number(e.target.getAttribute('data-id'));
    const product = loadedItems.find((p) => p.id === id);
    if (product) {
      document.getElementById('modal-prod-name').textContent = product.name;
      document.getElementById('modal-prod-id').textContent = `#${product.id}`;
      document.getElementById('modal-prod-cat').textContent = product.category || 'Umum';
      document.getElementById('modal-prod-price').textContent = `Rp ${Number(product.price).toLocaleString('id-ID')}`;
      detailModal.classList.add('open');
    }
  }
});

document.getElementById('btn-close-detail').addEventListener('click', () => {
  detailModal.classList.remove('open');
});

document.getElementById('user-btn-search').addEventListener('click', () => {
  currentSearch = document.getElementById('user-search-input').value;
  currentPage = 1;
  renderUserCatalog();
});

document.getElementById('user-btn-reset').addEventListener('click', () => {
  document.getElementById('user-search-input').value = '';
  currentSearch = '';
  currentPage = 1;
  renderUserCatalog();
});

btnPrev.addEventListener('click', () => {
  if (currentPage > 1) {
    currentPage--;
    renderUserCatalog();
  }
});

btnNext.addEventListener('click', () => {
  currentPage++;
  renderUserCatalog();
});

document.addEventListener('DOMContentLoaded', renderUserCatalog);