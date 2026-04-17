/* ============================================
   DIIANOVA Admin Panel Engine
   ============================================ */

const STORAGE_KEY = 'diianova_cms';
const PRODUCTS_KEY = 'diianova_products';

// === Default Data ===
const DEFAULT_CONTENT = {
  texts: {
    // Announcement
    'announcement': 'Free shipping on orders over $75 · Hand-poured with love in small batches',

    // Homepage Hero
    'hero-subtitle': 'Handmade with Intention',
    'hero-title': 'Light Your Space<br>with <em>Meaning</em>',
    'hero-desc': 'Each Diianova candle is hand-poured in small batches using 100% natural soy wax, crafted to fill your home with warmth, calm, and a sense of belonging.',
    'hero-btn1': 'Shop Collection',
    'hero-btn2': 'Our Story',

    // Featured Section
    'featured-subtitle': 'Curated for You',
    'featured-title': 'Our Bestsellers',
    'featured-desc': 'Discover the scents that have captured hearts and filled homes with warmth and tranquility.',

    // Brand Story
    'story-subtitle': 'Our Story',
    'story-title': 'Born from a Love of<br>Light & Intention',
    'story-p1': 'Diianova began in a small kitchen with a simple belief: that the objects we surround ourselves with should carry meaning. Each candle we create is more than wax and wick — it\'s a moment of peace, a ritual of self-care.',
    'story-quote': '"We don\'t just make candles. We craft the feeling of coming home."',
    'story-p2': 'Our founder started hand-pouring candles as a way to find calm in a chaotic world. What began as a personal ritual became a passion, and then a purpose — to share that warmth with you.',

    // Values
    'values-subtitle': 'What We Stand For',
    'values-title': 'Our Promise to You',
    'values-desc': 'Every Diianova candle is a reflection of our commitment to quality, sustainability, and mindful living.',
    'value1-title': '100% Handmade',
    'value1-desc': 'Each candle is carefully hand-poured with love and precision in our studio.',
    'value2-title': 'Eco-Friendly',
    'value2-desc': 'We use only natural, sustainably sourced materials for our products.',
    'value3-title': 'Vegan & Cruelty-Free',
    'value3-desc': 'No animal products, ever. Our candles are 100% plant-based and kind.',
    'value4-title': 'Clean Burning',
    'value4-desc': 'Pure soy wax with cotton wicks for a clean, toxin-free burn every time.',
    'value5-title': 'Sustainable Packaging',
    'value5-desc': 'Recyclable and minimal packaging, because luxury shouldn\'t cost the earth.',

    // Testimonials
    'testimonials-subtitle': 'What Our Community Says',
    'testimonials-title': 'Stories from Our Customers',
    'review1-text': '"The Golden Hour candle has become my evening ritual. The scent fills the room with the most beautiful warmth — it truly feels like a hug."',
    'review1-name': 'Sarah M.',
    'review1-location': 'Los Angeles, CA',
    'review2-text': '"Beautifully packaged, incredible scent throw, and knowing it\'s handmade and eco-friendly makes it even more special. I\'m a customer for life."',
    'review2-name': 'Emma L.',
    'review2-location': 'London, UK',
    'review3-text': '"I bought Quiet Night as a gift for my mom and she loved it so much I had to order two more for myself. The lavender is absolutely heavenly."',
    'review3-name': 'James T.',
    'review3-location': 'Toronto, CA',

    // CTA
    'cta-title': 'Ready to Transform<br>Your Space?',
    'cta-desc': 'Discover the scent that speaks to your soul. Hand-poured, eco-friendly, and made with intention.',
    'cta-btn': 'Explore the Collection',

    // Newsletter
    'newsletter-subtitle': 'Stay Connected',
    'newsletter-title': 'Join the Diianova Community',
    'newsletter-desc': 'Be the first to know about new scents, exclusive collections, and the stories behind our candles.',

    // Footer
    'footer-desc': 'Hand-poured soy candles crafted with love, intention, and the finest natural ingredients. Lighting spaces with meaning since 2022.',
    'footer-copyright': '© 2024 Diianova. All rights reserved. Hand-poured with ♡',

    // About Page
    'about-hero-title': 'Crafted with Heart,<br>Lit with Intention',
    'about-hero-desc': 'Diianova was born from a simple idea — that the light we bring into our homes should carry meaning, warmth, and a sense of calm that lingers long after the flame is gone.',
    'about-s1-title': 'How It All Began',
    'about-s1-p1': 'It started with a quiet evening, a desire for something that felt real. In a small kitchen, surrounded by essential oils and natural soy wax, the first Diianova candle was poured — not as a product, but as a personal ritual.',
    'about-s1-p2': 'What began as a way to find peace in the everyday slowly became something bigger. Friends noticed the scents, the care, the intention behind each pour. Word spread, and Diianova evolved from a personal project into a brand built on the belief that luxury should be meaningful.',
    'about-s1-p3': 'Every candle we make still carries that original intention — to create a moment of calm, a small luxury that transforms the ordinary into something beautiful.',
    'about-s2-title': 'The Art of Slow Making',
    'about-s2-p1': 'In a world that moves fast, we choose to slow down. Every Diianova candle is hand-poured in small batches, allowing us to give each one the attention it deserves. We don\'t rush perfection.',
    'about-s2-p2': 'We carefully blend premium fragrance oils with 100% natural soy wax, testing each scent composition dozens of times before it earns the Diianova name. Our cotton and wood wicks are chosen for their clean, even burn — so you can enjoy every moment of your candle\'s life.',
    'about-s2-p3': 'This isn\'t mass production. It\'s craftsmanship with heart — and you can feel the difference the moment you light the wick.',
    'about-sust-title': 'Sustainability is Not a Trend. It\'s Our Foundation.',
    'about-sust-p1': 'From the beginning, Diianova has been built on the principle that luxury and sustainability can — and should — coexist. Every decision we make considers its impact on the planet.',
    'about-sust-p2': 'Our soy wax is sustainably sourced. Our fragrances are phthalate-free. Our packaging is recyclable and minimal. Our vessels are designed to be reused long after the last flame fades.',
    'about-sust-p3': 'We believe that the most beautiful things in life are those that don\'t come at the expense of our world. That\'s not just a philosophy — it\'s our promise.',

    // Shop Page
    'shop-title': 'Our Collection',
    'shop-desc': 'Each candle is a unique experience — hand-poured, thoughtfully scented, and made to bring warmth into your world.',
  },
  images: {}
};

const DEFAULT_PRODUCTS = [
  { id: 1, name: 'Golden Hour', scent: 'Amber · Vanilla · Sandalwood', price: '42.00', badge: 'Bestseller', image: 'images/EDE86F58-B56C-498B-80AB-D124D121694D.PNG' },
  { id: 2, name: 'Morning Mist', scent: 'Eucalyptus · Sea Salt · White Tea', price: '38.00', badge: '', image: 'images/5B4A921E-6D3D-4879-9A23-A5477AEAE2E2.PNG' },
  { id: 3, name: 'Velvet Rose', scent: 'Rose · Oud · Black Pepper', price: '46.00', badge: 'New', image: 'images/E59B6479-68D0-4EB4-A8F9-CA8D849C7597.PNG' },
  { id: 4, name: 'Quiet Night', scent: 'Lavender · Chamomile · Cedarwood', price: '40.00', badge: '', image: 'images/6019E0D9-0CB3-4315-8B48-175F9280938E.PNG' },
  { id: 5, name: 'Wild Fig', scent: 'Fig · Cashmere · Tonka Bean', price: '44.00', badge: '', image: 'images/E95A179A-4629-4691-9EA3-71E341EB2734.PNG' },
  { id: 6, name: 'Sunday Morning', scent: 'Fresh Linen · Bergamot · Musk', price: '38.00', badge: 'Limited', image: 'images/D4C4287C-7026-41D8-A839-686DC34A0011.PNG' },
  { id: 7, name: 'Cedar & Smoke', scent: 'Cedarwood · Smoke · Leather', price: '45.00', badge: '', image: 'images/EDE86F58-B56C-498B-80AB-D124D121694D.PNG' },
  { id: 8, name: 'Honey & Sage', scent: 'Wild Honey · Sage · Warm Amber', price: '42.00', badge: '', image: 'images/A4CF0064-0659-4078-B49D-6EA8FE76D7CB.PNG' },
  { id: 9, name: 'Peony Blush', scent: 'Peony · Pink Pepper · Vanilla', price: '40.00', badge: 'Bestseller', image: 'images/4143D396-E643-4C90-A372-C6F5085B0F8D.PNG' },
];

// === State ===
let cmsData = {};
let products = [];
let currentSection = 'dashboard';
let editingProductId = null;

// === Init ===
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  renderSidebar();
  showSection('dashboard');
  bindGlobalEvents();
});

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    cmsData = saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(DEFAULT_CONTENT));
  } catch(e) {
    cmsData = JSON.parse(JSON.stringify(DEFAULT_CONTENT));
  }

  // Ensure texts and images exist
  if (!cmsData.texts) cmsData.texts = {};
  if (!cmsData.images) cmsData.images = {};

  // Merge defaults for any missing keys
  Object.keys(DEFAULT_CONTENT.texts).forEach(key => {
    if (cmsData.texts[key] === undefined) {
      cmsData.texts[key] = DEFAULT_CONTENT.texts[key];
    }
  });

  try {
    const savedProducts = localStorage.getItem(PRODUCTS_KEY);
    products = savedProducts ? JSON.parse(savedProducts) : JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  } catch(e) {
    products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  }
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cmsData));
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

// === Navigation ===
function renderSidebar() {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const section = item.dataset.section;
      if (section) showSection(section);
    });
  });
}

function showSection(section) {
  currentSection = section;

  // Update nav
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const activeNav = document.querySelector(`.nav-item[data-section="${section}"]`);
  if (activeNav) activeNav.classList.add('active');

  // Update topbar
  const titles = {
    dashboard: ['Dashboard', 'Overview of your website content'],
    homepage: ['Homepage', 'Edit hero section, featured area, and brand story'],
    products: ['Products', 'Manage your candle products'],
    about: ['About Page', 'Edit brand story and company information'],
    testimonials: ['Testimonials', 'Manage customer reviews'],
    settings: ['Settings', 'General website settings and configuration'],
  };
  const [title, subtitle] = titles[section] || [section, ''];
  document.querySelector('.topbar-title h1').textContent = title;
  document.querySelector('.topbar-title p').textContent = subtitle;

  // Render section
  const content = document.querySelector('.admin-content');
  switch(section) {
    case 'dashboard': content.innerHTML = renderDashboard(); break;
    case 'homepage': content.innerHTML = renderHomepage(); break;
    case 'products': content.innerHTML = renderProducts(); break;
    case 'about': content.innerHTML = renderAbout(); break;
    case 'testimonials': content.innerHTML = renderTestimonials(); break;
    case 'settings': content.innerHTML = renderSettings(); break;
  }

  bindSectionEvents();
}

// === Renderers ===
function renderDashboard() {
  return `
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon">📦</div>
        <div class="stat-value">${products.length}</div>
        <div class="stat-label">Total Products</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">📄</div>
        <div class="stat-value">4</div>
        <div class="stat-label">Website Pages</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">💬</div>
        <div class="stat-value">3</div>
        <div class="stat-label">Testimonials</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">🖼️</div>
        <div class="stat-value">${Object.keys(cmsData.images).length + 10}</div>
        <div class="stat-label">Images</div>
      </div>
    </div>

    <div class="admin-card">
      <div class="card-header">
        <h2><span class="icon">⚡</span> Quick Actions</h2>
      </div>
      <div class="card-body" style="display:flex;gap:12px;flex-wrap:wrap;">
        <button class="btn-admin btn-primary" onclick="showSection('homepage')">✏️ Edit Homepage</button>
        <button class="btn-admin btn-secondary" onclick="showSection('products')">📦 Manage Products</button>
        <button class="btn-admin btn-secondary" onclick="showSection('about')">📖 Edit About Page</button>
        <button class="btn-admin btn-secondary" onclick="showSection('testimonials')">💬 Edit Reviews</button>
        <button class="btn-admin btn-secondary" onclick="window.open('index.html','_blank')">👁️ View Website</button>
      </div>
    </div>

    <div class="admin-card">
      <div class="card-header">
        <h2><span class="icon">📦</span> Products Overview</h2>
        <button class="btn-admin btn-primary btn-sm" onclick="showSection('products')">View All</button>
      </div>
      <div class="card-body">
        <div class="admin-products-grid">
          ${products.slice(0, 4).map(p => `
            <div class="admin-product-card">
              <div class="product-thumb">
                <img src="${p.image}" alt="${p.name}">
              </div>
              <div class="product-card-body">
                <h3>${p.name}</h3>
                <div class="scent">${p.scent}</div>
                <div class="price">$${p.price}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderHomepage() {
  return `
    <!-- Announcement Bar -->
    <div class="admin-card">
      <div class="card-header">
        <h2><span class="icon">📢</span> Announcement Bar</h2>
      </div>
      <div class="card-body">
        <div class="form-group">
          <label class="form-label">Announcement Text</label>
          <input class="form-input cms-text" data-key="announcement" value="${escHtml(cmsData.texts['announcement'] || '')}">
        </div>
      </div>
    </div>

    <!-- Hero Section -->
    <div class="admin-card">
      <div class="card-header">
        <h2><span class="icon">🏠</span> Hero Section</h2>
      </div>
      <div class="card-body">
        <div class="form-row">
          <div>
            <div class="form-group">
              <label class="form-label">Subtitle</label>
              <input class="form-input cms-text" data-key="hero-subtitle" value="${escHtml(cmsData.texts['hero-subtitle'] || '')}">
            </div>
            <div class="form-group">
              <label class="form-label">Main Title <span class="form-sublabel">(HTML allowed: &lt;em&gt; for italic)</span></label>
              <input class="form-input cms-text" data-key="hero-title" value="${escHtml(cmsData.texts['hero-title'] || '')}">
            </div>
            <div class="form-group">
              <label class="form-label">Description</label>
              <textarea class="form-textarea cms-text" data-key="hero-desc" rows="3">${escHtml(cmsData.texts['hero-desc'] || '')}</textarea>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Button 1 Text</label>
                <input class="form-input cms-text" data-key="hero-btn1" value="${escHtml(cmsData.texts['hero-btn1'] || '')}">
              </div>
              <div class="form-group">
                <label class="form-label">Button 2 Text</label>
                <input class="form-input cms-text" data-key="hero-btn2" value="${escHtml(cmsData.texts['hero-btn2'] || '')}">
              </div>
            </div>
          </div>
          <div>
            <div class="form-group">
              <label class="form-label">Hero Image</label>
              ${renderImageUpload('hero-image', cmsData.images['hero-image'] || 'images/0AB4E7F1-6479-4BFF-9764-D073AFA1709F.PNG')}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Featured Section -->
    <div class="admin-card">
      <div class="card-header">
        <h2><span class="icon">⭐</span> Featured Products Section</h2>
      </div>
      <div class="card-body">
        <div class="form-group">
          <label class="form-label">Section Subtitle</label>
          <input class="form-input cms-text" data-key="featured-subtitle" value="${escHtml(cmsData.texts['featured-subtitle'] || '')}">
        </div>
        <div class="form-group">
          <label class="form-label">Section Title</label>
          <input class="form-input cms-text" data-key="featured-title" value="${escHtml(cmsData.texts['featured-title'] || '')}">
        </div>
        <div class="form-group">
          <label class="form-label">Section Description</label>
          <textarea class="form-textarea cms-text" data-key="featured-desc" rows="2">${escHtml(cmsData.texts['featured-desc'] || '')}</textarea>
        </div>
      </div>
    </div>

    <!-- Brand Story -->
    <div class="admin-card">
      <div class="card-header">
        <h2><span class="icon">📖</span> Brand Story Section</h2>
      </div>
      <div class="card-body">
        <div class="form-row">
          <div>
            <div class="form-group">
              <label class="form-label">Subtitle</label>
              <input class="form-input cms-text" data-key="story-subtitle" value="${escHtml(cmsData.texts['story-subtitle'] || '')}">
            </div>
            <div class="form-group">
              <label class="form-label">Title</label>
              <input class="form-input cms-text" data-key="story-title" value="${escHtml(cmsData.texts['story-title'] || '')}">
            </div>
            <div class="form-group">
              <label class="form-label">Paragraph 1</label>
              <textarea class="form-textarea cms-text" data-key="story-p1" rows="3">${escHtml(cmsData.texts['story-p1'] || '')}</textarea>
            </div>
            <div class="form-group">
              <label class="form-label">Quote</label>
              <input class="form-input cms-text" data-key="story-quote" value="${escHtml(cmsData.texts['story-quote'] || '')}">
            </div>
            <div class="form-group">
              <label class="form-label">Paragraph 2</label>
              <textarea class="form-textarea cms-text" data-key="story-p2" rows="3">${escHtml(cmsData.texts['story-p2'] || '')}</textarea>
            </div>
          </div>
          <div>
            <div class="form-group">
              <label class="form-label">Story Image</label>
              ${renderImageUpload('story-image', cmsData.images['story-image'] || 'images/A4CF0064-0659-4078-B49D-6EA8FE76D7CB.PNG')}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Values Section -->
    <div class="admin-card">
      <div class="card-header">
        <h2><span class="icon">🌿</span> Values Section</h2>
      </div>
      <div class="card-body">
        <div class="form-group">
          <label class="form-label">Section Subtitle</label>
          <input class="form-input cms-text" data-key="values-subtitle" value="${escHtml(cmsData.texts['values-subtitle'] || '')}">
        </div>
        <div class="form-group">
          <label class="form-label">Section Title</label>
          <input class="form-input cms-text" data-key="values-title" value="${escHtml(cmsData.texts['values-title'] || '')}">
        </div>
        <div class="form-group">
          <label class="form-label">Section Description</label>
          <textarea class="form-textarea cms-text" data-key="values-desc" rows="2">${escHtml(cmsData.texts['values-desc'] || '')}</textarea>
        </div>
        <hr class="divider">
        ${[1,2,3,4,5].map(i => `
          <div class="form-row" style="margin-bottom:16px;">
            <div class="form-group">
              <label class="form-label">Value ${i} Title</label>
              <input class="form-input cms-text" data-key="value${i}-title" value="${escHtml(cmsData.texts[`value${i}-title`] || '')}">
            </div>
            <div class="form-group">
              <label class="form-label">Value ${i} Description</label>
              <input class="form-input cms-text" data-key="value${i}-desc" value="${escHtml(cmsData.texts[`value${i}-desc`] || '')}">
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- CTA & Newsletter -->
    <div class="admin-card">
      <div class="card-header">
        <h2><span class="icon">📣</span> CTA & Newsletter</h2>
      </div>
      <div class="card-body">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">CTA Title</label>
            <input class="form-input cms-text" data-key="cta-title" value="${escHtml(cmsData.texts['cta-title'] || '')}">
          </div>
          <div class="form-group">
            <label class="form-label">CTA Button Text</label>
            <input class="form-input cms-text" data-key="cta-btn" value="${escHtml(cmsData.texts['cta-btn'] || '')}">
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">CTA Description</label>
          <textarea class="form-textarea cms-text" data-key="cta-desc" rows="2">${escHtml(cmsData.texts['cta-desc'] || '')}</textarea>
        </div>
        <hr class="divider">
        <div class="form-group">
          <label class="form-label">Newsletter Subtitle</label>
          <input class="form-input cms-text" data-key="newsletter-subtitle" value="${escHtml(cmsData.texts['newsletter-subtitle'] || '')}">
        </div>
        <div class="form-group">
          <label class="form-label">Newsletter Title</label>
          <input class="form-input cms-text" data-key="newsletter-title" value="${escHtml(cmsData.texts['newsletter-title'] || '')}">
        </div>
        <div class="form-group">
          <label class="form-label">Newsletter Description</label>
          <textarea class="form-textarea cms-text" data-key="newsletter-desc" rows="2">${escHtml(cmsData.texts['newsletter-desc'] || '')}</textarea>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <div class="admin-card">
      <div class="card-header">
        <h2><span class="icon">🔗</span> Footer</h2>
      </div>
      <div class="card-body">
        <div class="form-group">
          <label class="form-label">Footer Description</label>
          <textarea class="form-textarea cms-text" data-key="footer-desc" rows="2">${escHtml(cmsData.texts['footer-desc'] || '')}</textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Copyright Text</label>
          <input class="form-input cms-text" data-key="footer-copyright" value="${escHtml(cmsData.texts['footer-copyright'] || '')}">
        </div>
      </div>
    </div>

    <div style="display:flex;gap:12px;justify-content:flex-end;margin-top:8px;">
      <button class="btn-admin btn-primary btn-lg" onclick="saveAllTexts()">💾 Save All Changes</button>
    </div>
  `;
}

function renderProducts() {
  return `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;">
      <div>
        <span style="color:var(--admin-text-muted);font-size:0.88rem;">${products.length} products</span>
      </div>
      <button class="btn-admin btn-primary" onclick="openProductModal()">+ Add Product</button>
    </div>

    <div class="admin-products-grid">
      ${products.map(p => `
        <div class="admin-product-card">
          <div class="product-thumb">
            <img src="${p.image}" alt="${p.name}" onerror="this.style.display='none'">
          </div>
          <div class="product-card-body">
            <h3>${p.name}</h3>
            <div class="scent">${p.scent}</div>
            <div class="price">$${p.price}</div>
            ${p.badge ? `<span style="display:inline-block;margin-top:8px;background:var(--admin-accent-glow);color:var(--admin-accent);font-size:0.7rem;padding:3px 10px;border-radius:4px;font-weight:600;letter-spacing:0.5px;">${p.badge}</span>` : ''}
            <div class="product-card-actions">
              <button class="btn-admin btn-secondary btn-sm" onclick="openProductModal(${p.id})">✏️ Edit</button>
              <button class="btn-admin btn-danger btn-sm" onclick="deleteProduct(${p.id})">🗑️ Delete</button>
            </div>
          </div>
        </div>
      `).join('')}
    </div>

    <!-- Product Modal -->
    <div class="modal-overlay" id="productModal">
      <div class="modal">
        <div class="modal-header">
          <h3 id="modalTitle">Add Product</h3>
          <button class="modal-close" onclick="closeProductModal()">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">Product Name</label>
            <input class="form-input" id="prodName" placeholder="e.g. Golden Hour">
          </div>
          <div class="form-group">
            <label class="form-label">Scent Notes</label>
            <input class="form-input" id="prodScent" placeholder="e.g. Amber · Vanilla · Sandalwood">
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Price ($)</label>
              <input class="form-input" id="prodPrice" type="number" step="0.01" placeholder="42.00">
            </div>
            <div class="form-group">
              <label class="form-label">Badge <span class="form-sublabel">(optional)</span></label>
              <select class="form-select" id="prodBadge">
                <option value="">None</option>
                <option value="Bestseller">Bestseller</option>
                <option value="New">New</option>
                <option value="Limited">Limited</option>
                <option value="Sale">Sale</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Product Image</label>
            <div class="image-upload-area" id="prodImageUpload" onclick="document.getElementById('prodImageInput').click()">
              <div class="upload-placeholder" id="prodImagePlaceholder">
                <div class="icon">📸</div>
                <p>Click to upload image</p>
                <p class="hint">PNG, JPG up to 5MB</p>
              </div>
              <div class="image-preview" id="prodImagePreview" style="display:none;">
                <img id="prodImagePreviewImg" src="" alt="Preview">
              </div>
            </div>
            <input type="file" class="image-upload-input" id="prodImageInput" accept="image/*">
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn-admin btn-secondary" onclick="closeProductModal()">Cancel</button>
          <button class="btn-admin btn-primary" onclick="saveProduct()">Save Product</button>
        </div>
      </div>
    </div>
  `;
}

function renderTestimonials() {
  return `
    <div class="admin-card">
      <div class="card-header">
        <h2><span class="icon">💬</span> Testimonials Section Header</h2>
      </div>
      <div class="card-body">
        <div class="form-group">
          <label class="form-label">Subtitle</label>
          <input class="form-input cms-text" data-key="testimonials-subtitle" value="${escHtml(cmsData.texts['testimonials-subtitle'] || '')}">
        </div>
        <div class="form-group">
          <label class="form-label">Title</label>
          <input class="form-input cms-text" data-key="testimonials-title" value="${escHtml(cmsData.texts['testimonials-title'] || '')}">
        </div>
      </div>
    </div>

    ${[1,2,3].map(i => `
      <div class="admin-card">
        <div class="card-header">
          <h2><span class="icon">⭐</span> Review #${i}</h2>
        </div>
        <div class="card-body">
          <div class="form-group">
            <label class="form-label">Review Text</label>
            <textarea class="form-textarea cms-text" data-key="review${i}-text" rows="3">${escHtml(cmsData.texts[`review${i}-text`] || '')}</textarea>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Customer Name</label>
              <input class="form-input cms-text" data-key="review${i}-name" value="${escHtml(cmsData.texts[`review${i}-name`] || '')}">
            </div>
            <div class="form-group">
              <label class="form-label">Location</label>
              <input class="form-input cms-text" data-key="review${i}-location" value="${escHtml(cmsData.texts[`review${i}-location`] || '')}">
            </div>
          </div>
        </div>
      </div>
    `).join('')}

    <div style="display:flex;gap:12px;justify-content:flex-end;margin-top:8px;">
      <button class="btn-admin btn-primary btn-lg" onclick="saveAllTexts()">💾 Save All Changes</button>
    </div>
  `;
}

function renderAbout() {
  return `
    <!-- About Hero -->
    <div class="admin-card">
      <div class="card-header">
        <h2><span class="icon">🏔️</span> About Hero</h2>
      </div>
      <div class="card-body">
        <div class="form-group">
          <label class="form-label">Hero Title</label>
          <input class="form-input cms-text" data-key="about-hero-title" value="${escHtml(cmsData.texts['about-hero-title'] || '')}">
        </div>
        <div class="form-group">
          <label class="form-label">Hero Description</label>
          <textarea class="form-textarea cms-text" data-key="about-hero-desc" rows="3">${escHtml(cmsData.texts['about-hero-desc'] || '')}</textarea>
        </div>
      </div>
    </div>

    <!-- Story Section 1 -->
    <div class="admin-card">
      <div class="card-header">
        <h2><span class="icon">📖</span> Story Section 1 — How It Began</h2>
      </div>
      <div class="card-body">
        <div class="form-row">
          <div>
            <div class="form-group">
              <label class="form-label">Title</label>
              <input class="form-input cms-text" data-key="about-s1-title" value="${escHtml(cmsData.texts['about-s1-title'] || '')}">
            </div>
            <div class="form-group">
              <label class="form-label">Paragraph 1</label>
              <textarea class="form-textarea cms-text" data-key="about-s1-p1" rows="3">${escHtml(cmsData.texts['about-s1-p1'] || '')}</textarea>
            </div>
            <div class="form-group">
              <label class="form-label">Paragraph 2</label>
              <textarea class="form-textarea cms-text" data-key="about-s1-p2" rows="3">${escHtml(cmsData.texts['about-s1-p2'] || '')}</textarea>
            </div>
            <div class="form-group">
              <label class="form-label">Paragraph 3</label>
              <textarea class="form-textarea cms-text" data-key="about-s1-p3" rows="3">${escHtml(cmsData.texts['about-s1-p3'] || '')}</textarea>
            </div>
          </div>
          <div>
            <div class="form-group">
              <label class="form-label">Section Image</label>
              ${renderImageUpload('about-s1-image', cmsData.images['about-s1-image'] || 'images/A4CF0064-0659-4078-B49D-6EA8FE76D7CB.PNG')}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Story Section 2 -->
    <div class="admin-card">
      <div class="card-header">
        <h2><span class="icon">✨</span> Story Section 2 — The Craft</h2>
      </div>
      <div class="card-body">
        <div class="form-row">
          <div>
            <div class="form-group">
              <label class="form-label">Title</label>
              <input class="form-input cms-text" data-key="about-s2-title" value="${escHtml(cmsData.texts['about-s2-title'] || '')}">
            </div>
            <div class="form-group">
              <label class="form-label">Paragraph 1</label>
              <textarea class="form-textarea cms-text" data-key="about-s2-p1" rows="3">${escHtml(cmsData.texts['about-s2-p1'] || '')}</textarea>
            </div>
            <div class="form-group">
              <label class="form-label">Paragraph 2</label>
              <textarea class="form-textarea cms-text" data-key="about-s2-p2" rows="3">${escHtml(cmsData.texts['about-s2-p2'] || '')}</textarea>
            </div>
            <div class="form-group">
              <label class="form-label">Paragraph 3</label>
              <textarea class="form-textarea cms-text" data-key="about-s2-p3" rows="3">${escHtml(cmsData.texts['about-s2-p3'] || '')}</textarea>
            </div>
          </div>
          <div>
            <div class="form-group">
              <label class="form-label">Section Image</label>
              ${renderImageUpload('about-s2-image', cmsData.images['about-s2-image'] || 'images/514DC122-B9F5-4C52-B997-32BBFADB98BF.PNG')}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Sustainability -->
    <div class="admin-card">
      <div class="card-header">
        <h2><span class="icon">🌍</span> Sustainability Section</h2>
      </div>
      <div class="card-body">
        <div class="form-row">
          <div>
            <div class="form-group">
              <label class="form-label">Title</label>
              <input class="form-input cms-text" data-key="about-sust-title" value="${escHtml(cmsData.texts['about-sust-title'] || '')}">
            </div>
            <div class="form-group">
              <label class="form-label">Paragraph 1</label>
              <textarea class="form-textarea cms-text" data-key="about-sust-p1" rows="3">${escHtml(cmsData.texts['about-sust-p1'] || '')}</textarea>
            </div>
            <div class="form-group">
              <label class="form-label">Paragraph 2</label>
              <textarea class="form-textarea cms-text" data-key="about-sust-p2" rows="3">${escHtml(cmsData.texts['about-sust-p2'] || '')}</textarea>
            </div>
            <div class="form-group">
              <label class="form-label">Paragraph 3</label>
              <textarea class="form-textarea cms-text" data-key="about-sust-p3" rows="3">${escHtml(cmsData.texts['about-sust-p3'] || '')}</textarea>
            </div>
          </div>
          <div>
            <div class="form-group">
              <label class="form-label">Section Image</label>
              ${renderImageUpload('about-sust-image', cmsData.images['about-sust-image'] || 'images/5B4A921E-6D3D-4879-9A23-A5477AEAE2E2.PNG')}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Shop Page -->
    <div class="admin-card">
      <div class="card-header">
        <h2><span class="icon">🛍️</span> Shop Page Header</h2>
      </div>
      <div class="card-body">
        <div class="form-group">
          <label class="form-label">Page Title</label>
          <input class="form-input cms-text" data-key="shop-title" value="${escHtml(cmsData.texts['shop-title'] || '')}">
        </div>
        <div class="form-group">
          <label class="form-label">Page Description</label>
          <textarea class="form-textarea cms-text" data-key="shop-desc" rows="2">${escHtml(cmsData.texts['shop-desc'] || '')}</textarea>
        </div>
      </div>
    </div>

    <div style="display:flex;gap:12px;justify-content:flex-end;margin-top:8px;">
      <button class="btn-admin btn-primary btn-lg" onclick="saveAllTexts()">💾 Save All Changes</button>
    </div>
  `;
}

function renderSettings() {
  return `
    <div class="admin-card">
      <div class="card-header">
        <h2><span class="icon">⚙️</span> Data Management</h2>
      </div>
      <div class="card-body">
        <p style="color:var(--admin-text-secondary);font-size:0.88rem;margin-bottom:20px;">
          Manage your website content data. Export to back up, import to restore, or reset to start fresh.
        </p>
        <div style="display:flex;gap:12px;flex-wrap:wrap;">
          <button class="btn-admin btn-secondary" onclick="exportData()">📥 Export Data</button>
          <button class="btn-admin btn-secondary" onclick="document.getElementById('importInput').click()">📤 Import Data</button>
          <button class="btn-admin btn-danger" onclick="resetData()">🔄 Reset to Default</button>
        </div>
        <input type="file" id="importInput" accept=".json" style="display:none" onchange="importData(event)">
      </div>
    </div>

    <div class="admin-card">
      <div class="card-header">
        <h2><span class="icon">🔗</span> Quick Links</h2>
      </div>
      <div class="card-body" style="display:flex;gap:12px;flex-wrap:wrap;">
        <a href="index.html" target="_blank" class="btn-admin btn-secondary">🏠 Homepage</a>
        <a href="shop.html" target="_blank" class="btn-admin btn-secondary">🛍️ Shop</a>
        <a href="product.html" target="_blank" class="btn-admin btn-secondary">📦 Product Page</a>
        <a href="about.html" target="_blank" class="btn-admin btn-secondary">📖 About Page</a>
      </div>
    </div>
  `;
}

// === Image Upload Helper ===
function renderImageUpload(key, currentSrc) {
  const hasImage = currentSrc && currentSrc !== '';
  return `
    <div class="image-upload-area ${hasImage ? 'has-image' : ''}" data-img-key="${key}" onclick="triggerImageUpload('${key}')">
      ${hasImage ? `
        <div class="image-preview">
          <img src="${currentSrc}" alt="Current image" id="imgPreview-${key}">
          <div class="image-actions">
            <button onclick="event.stopPropagation(); removeImage('${key}')" title="Remove image">✕</button>
          </div>
        </div>
      ` : `
        <div class="upload-placeholder" id="placeholder-${key}">
          <div class="icon">📸</div>
          <p>Click to upload image</p>
          <p class="hint">PNG, JPG up to 5MB</p>
        </div>
      `}
    </div>
    <input type="file" class="image-upload-input" id="fileInput-${key}" accept="image/*" onchange="handleImageUpload(event, '${key}')">
  `;
}

// === Event Binding ===
function bindGlobalEvents() {
  // Mobile sidebar toggle
  const topbar = document.querySelector('.admin-topbar');
  if (topbar) {
    const mobileBtn = topbar.querySelector('.mobile-menu-btn');
    if (mobileBtn) {
      mobileBtn.addEventListener('click', () => {
        document.querySelector('.admin-sidebar').classList.toggle('open');
      });
    }
  }
}

function bindSectionEvents() {
  // Auto-save on input change for text fields
  document.querySelectorAll('.cms-text').forEach(input => {
    input.addEventListener('input', () => {
      const key = input.dataset.key;
      if (key) {
        cmsData.texts[key] = input.value;
      }
    });
  });
}

// === Actions ===
function saveAllTexts() {
  // Collect all text inputs
  document.querySelectorAll('.cms-text').forEach(input => {
    const key = input.dataset.key;
    if (key) {
      cmsData.texts[key] = input.tagName === 'TEXTAREA' ? input.value : input.value;
    }
  });

  saveData();
  showToast('All changes saved successfully!', 'success');
}

function triggerImageUpload(key) {
  document.getElementById(`fileInput-${key}`).click();
}

function handleImageUpload(event, key) {
  const file = event.target.files[0];
  if (!file) return;

  if (file.size > 5 * 1024 * 1024) {
    showToast('Image must be under 5MB', 'error');
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    cmsData.images[key] = e.target.result;
    saveData();

    // Update preview
    const area = document.querySelector(`[data-img-key="${key}"]`);
    if (area) {
      area.classList.add('has-image');
      area.innerHTML = `
        <div class="image-preview">
          <img src="${e.target.result}" alt="Uploaded">
          <div class="image-actions">
            <button onclick="event.stopPropagation(); removeImage('${key}')" title="Remove">✕</button>
          </div>
        </div>
      `;
    }
    showToast('Image uploaded!', 'success');
  };
  reader.readAsDataURL(file);
}

function removeImage(key) {
  delete cmsData.images[key];
  saveData();
  showSection(currentSection); // Re-render
  showToast('Image removed', 'info');
}

// === Product CRUD ===
function openProductModal(id = null) {
  editingProductId = id;
  const modal = document.getElementById('productModal');
  modal.classList.add('active');

  document.getElementById('modalTitle').textContent = id ? 'Edit Product' : 'Add Product';

  if (id) {
    const p = products.find(p => p.id === id);
    if (p) {
      document.getElementById('prodName').value = p.name;
      document.getElementById('prodScent').value = p.scent;
      document.getElementById('prodPrice').value = p.price;
      document.getElementById('prodBadge').value = p.badge || '';

      if (p.image) {
        document.getElementById('prodImagePlaceholder').style.display = 'none';
        document.getElementById('prodImagePreview').style.display = 'block';
        document.getElementById('prodImagePreviewImg').src = p.image;
      }
    }
  } else {
    document.getElementById('prodName').value = '';
    document.getElementById('prodScent').value = '';
    document.getElementById('prodPrice').value = '';
    document.getElementById('prodBadge').value = '';
    document.getElementById('prodImagePlaceholder').style.display = '';
    document.getElementById('prodImagePreview').style.display = 'none';
  }

  // Bind image upload for product
  document.getElementById('prodImageInput').onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      document.getElementById('prodImagePlaceholder').style.display = 'none';
      document.getElementById('prodImagePreview').style.display = 'block';
      document.getElementById('prodImagePreviewImg').src = ev.target.result;
      document.getElementById('prodImageUpload').classList.add('has-image');
    };
    reader.readAsDataURL(file);
  };
}

function closeProductModal() {
  document.getElementById('productModal').classList.remove('active');
  editingProductId = null;
}

function saveProduct() {
  const name = document.getElementById('prodName').value.trim();
  const scent = document.getElementById('prodScent').value.trim();
  const price = document.getElementById('prodPrice').value.trim();
  const badge = document.getElementById('prodBadge').value;
  const imgSrc = document.getElementById('prodImagePreviewImg').src;

  if (!name || !price) {
    showToast('Name and price are required', 'error');
    return;
  }

  if (editingProductId) {
    const idx = products.findIndex(p => p.id === editingProductId);
    if (idx >= 0) {
      products[idx].name = name;
      products[idx].scent = scent;
      products[idx].price = price;
      products[idx].badge = badge;
      if (imgSrc && !imgSrc.endsWith('admin.html')) products[idx].image = imgSrc;
    }
  } else {
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    products.push({
      id: newId,
      name,
      scent,
      price,
      badge,
      image: imgSrc && !imgSrc.endsWith('admin.html') ? imgSrc : 'images/0AB4E7F1-6479-4BFF-9764-D073AFA1709F.PNG'
    });
  }

  saveData();
  closeProductModal();
  showSection('products');
  showToast(editingProductId ? 'Product updated!' : 'Product added!', 'success');
}

function deleteProduct(id) {
  if (!confirm('Are you sure you want to delete this product?')) return;
  products = products.filter(p => p.id !== id);
  saveData();
  showSection('products');
  showToast('Product deleted', 'info');
}

// === Import / Export / Reset ===
function exportData() {
  const data = { cms: cmsData, products };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `diianova-backup-${new Date().toISOString().slice(0,10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Data exported successfully!', 'success');
}

function importData(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (data.cms) {
        cmsData = data.cms;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cmsData));
      }
      if (data.products) {
        products = data.products;
        localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
      }
      showSection(currentSection);
      showToast('Data imported successfully!', 'success');
    } catch(err) {
      showToast('Invalid JSON file', 'error');
    }
  };
  reader.readAsText(file);
}

function resetData() {
  if (!confirm('Reset all content to defaults? This cannot be undone.')) return;
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(PRODUCTS_KEY);
  cmsData = JSON.parse(JSON.stringify(DEFAULT_CONTENT));
  products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  showSection(currentSection);
  showToast('All data reset to defaults', 'info');
}

// === Toast ===
function showToast(message, type = 'success') {
  // Remove existing
  document.querySelectorAll('.toast').forEach(t => t.remove());

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  toast.innerHTML = `<span>${icons[type] || ''}</span> ${message}`;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

// === Utils ===
function escHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
