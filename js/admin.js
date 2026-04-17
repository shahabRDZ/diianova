/* ============================================
   DIIANOVA Admin Panel — Professional CMS
   ============================================ */

const STORAGE_KEY = 'diianova_cms';
const PRODUCTS_KEY = 'diianova_products';

// === Complete Default Content ===
const DEFAULT_CONTENT = {
  texts: {
    // Global
    'announcement': 'Free shipping on orders over $75 &nbsp;·&nbsp; Hand-poured with love in small batches',

    // Hero
    'hero-subtitle': 'Handmade with Intention',
    'hero-title': 'Light Your Space<br>with <em>Meaning</em>',
    'hero-desc': 'Each Diianova candle is hand-poured in small batches using 100% natural soy wax, crafted to fill your home with warmth, calm, and a sense of belonging.',
    'hero-btn1': 'Shop Collection',
    'hero-btn2': 'Our Story',

    // Featured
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
    'value1-title': '100% Handmade', 'value1-desc': 'Each candle is carefully hand-poured with love and precision in our studio.',
    'value2-title': 'Eco-Friendly', 'value2-desc': 'We use only natural, sustainably sourced materials for our products.',
    'value3-title': 'Vegan & Cruelty-Free', 'value3-desc': 'No animal products, ever. Our candles are 100% plant-based and kind.',
    'value4-title': 'Clean Burning', 'value4-desc': 'Pure soy wax with cotton wicks for a clean, toxin-free burn every time.',
    'value5-title': 'Sustainable Packaging', 'value5-desc': 'Recyclable and minimal packaging, because luxury shouldn\'t cost the earth.',

    // Testimonials
    'testimonials-subtitle': 'What Our Community Says',
    'testimonials-title': 'Stories from Our Customers',
    'review1-text': '"The Golden Hour candle has become my evening ritual. The scent fills the room with the most beautiful warmth — it truly feels like a hug."',
    'review1-name': 'Sarah M.', 'review1-location': 'Los Angeles, CA',
    'review2-text': '"Beautifully packaged, incredible scent throw, and knowing it\'s handmade and eco-friendly makes it even more special. I\'m a customer for life."',
    'review2-name': 'Emma L.', 'review2-location': 'London, UK',
    'review3-text': '"I bought Quiet Night as a gift for my mom and she loved it so much I had to order two more for myself. The lavender is absolutely heavenly."',
    'review3-name': 'James T.', 'review3-location': 'Toronto, CA',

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

    // Shop Page
    'shop-title': 'Our Collection',
    'shop-desc': 'Each candle is a unique experience — hand-poured, thoughtfully scented, and made to bring warmth into your world.',

    // Product Page
    'product-name': 'Golden Hour',
    'product-tagline': '"The warmth of a sunset, captured in wax."',
    'product-price': '$42.00',
    'product-desc': 'Inspired by that magical moment when daylight turns golden, this candle wraps your space in a warm, enveloping embrace. Notes of rich amber and creamy vanilla rest on a foundation of grounding sandalwood, creating an atmosphere of complete serenity.',
    'product-scent-title': 'Scent Profile',
    'product-top-label': 'Top Note', 'product-top-note': 'Bergamot',
    'product-mid-label': 'Middle Note', 'product-mid-note': 'Amber & Vanilla',
    'product-base-label': 'Base Note', 'product-base-note': 'Sandalwood & Musk',
    'spec1-title': 'Burn Time', 'spec1-value': '45-50 hours',
    'spec2-title': 'Weight', 'spec2-value': '8 oz (227g)',
    'spec3-title': 'Wax', 'spec3-value': '100% Natural Soy',
    'spec4-title': 'Wick', 'spec4-value': 'Cotton & Wood Blend',
    'product-handpoured': 'Hand-poured in small batches — Each candle is unique, just like the moment it\'s made for.',
    'product-cart-btn': 'Add to Cart',
    'trust1': '🌿 Eco-Friendly', 'trust2': '🐰 Vegan', 'trust3': '🚚 Free Shipping 75+',
    'related-subtitle': 'You May Also Love',
    'related-title': 'Complete the Experience',

    // About Page
    'about-subtitle': 'Our Story',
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

    // About Process
    'process-subtitle': 'How We Create',
    'process-title': 'From Vision to Flame',
    'process-desc': 'Every Diianova candle goes through a thoughtful journey before it reaches your home.',
    'process1-title': 'Scent Creation', 'process1-desc': 'Each fragrance is carefully composed with top, middle, and base notes — tested and refined until it tells the perfect story.',
    'process2-title': 'Wax Preparation', 'process2-desc': 'We melt pure soy wax at precise temperatures, blending in our signature scent compositions at the perfect moment.',
    'process3-title': 'Hand Pouring', 'process3-desc': 'Every candle is poured by hand in small batches, ensuring consistency, quality, and that personal Diianova touch.',
    'process4-title': 'Curing & Care', 'process4-desc': 'Each candle cures for several days to achieve optimal scent throw before being inspected, labeled, and packaged with love.',

    // About Values
    'about-values-subtitle': 'Our Values',
    'about-values-title': 'What Guides Us',
    'about-val1-title': '100% Handmade', 'about-val1-desc': 'Every candle is hand-poured with precision and care.',
    'about-val2-title': 'Eco-Friendly', 'about-val2-desc': 'Natural, sustainably sourced materials only.',
    'about-val3-title': 'Vegan & Kind', 'about-val3-desc': '100% plant-based, cruelty-free always.',
    'about-val4-title': 'Clean Burning', 'about-val4-desc': 'Pure soy wax for a toxin-free experience.',
    'about-val5-title': 'Minimal Packaging', 'about-val5-desc': 'Recyclable, beautiful, and earth-conscious.',

    // About CTA
    'about-cta-title': 'Experience Diianova',
    'about-cta-desc': 'Discover the scents that have captured hearts worldwide. Hand-poured, sustainable, and made with soul.',
    'about-cta-btn': 'Shop the Collection',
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
let unsavedChanges = false;

// === Init ===
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  renderSidebar();
  showSection('dashboard');
});

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    cmsData = saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(DEFAULT_CONTENT));
  } catch(e) {
    cmsData = JSON.parse(JSON.stringify(DEFAULT_CONTENT));
  }
  if (!cmsData.texts) cmsData.texts = {};
  if (!cmsData.images) cmsData.images = {};
  Object.keys(DEFAULT_CONTENT.texts).forEach(key => {
    if (cmsData.texts[key] === undefined) cmsData.texts[key] = DEFAULT_CONTENT.texts[key];
  });
  try {
    const savedP = localStorage.getItem(PRODUCTS_KEY);
    products = savedP ? JSON.parse(savedP) : JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  } catch(e) {
    products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  }
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cmsData));
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  unsavedChanges = false;
  updateSaveIndicator();
}

function markUnsaved() {
  unsavedChanges = true;
  updateSaveIndicator();
}

function updateSaveIndicator() {
  const dot = document.getElementById('unsaved-dot');
  if (dot) dot.style.display = unsavedChanges ? 'inline-block' : 'none';
  const saveBtn = document.getElementById('global-save-btn');
  if (saveBtn) {
    saveBtn.classList.toggle('has-changes', unsavedChanges);
  }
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
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const activeNav = document.querySelector(`.nav-item[data-section="${section}"]`);
  if (activeNav) activeNav.classList.add('active');

  const titles = {
    dashboard: ['Dashboard', 'Website overview and quick actions'],
    homepage: ['Homepage', 'Hero, featured products, brand story, values'],
    products: ['Products', 'Add, edit, and manage your candle collection'],
    'product-detail': ['Product Page', 'Product detail page content and specs'],
    about: ['About Page', 'Brand story, process, and sustainability'],
    testimonials: ['Testimonials', 'Customer reviews and social proof'],
    global: ['Global Settings', 'Announcement bar, footer, newsletter, CTA'],
    settings: ['System', 'Export, import, and reset data'],
  };
  const [title, subtitle] = titles[section] || ['', ''];
  document.getElementById('topbar-title').textContent = title;
  document.getElementById('topbar-subtitle').textContent = subtitle;

  const content = document.querySelector('.admin-content');
  switch(section) {
    case 'dashboard': content.innerHTML = renderDashboard(); break;
    case 'homepage': content.innerHTML = renderHomepage(); break;
    case 'products': content.innerHTML = renderProducts(); break;
    case 'product-detail': content.innerHTML = renderProductDetail(); break;
    case 'about': content.innerHTML = renderAbout(); break;
    case 'testimonials': content.innerHTML = renderTestimonials(); break;
    case 'global': content.innerHTML = renderGlobal(); break;
    case 'settings': content.innerHTML = renderSettings(); break;
  }
  bindSectionEvents();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// === Helpers ===
function esc(str) { const d = document.createElement('div'); d.textContent = str || ''; return d.innerHTML; }

function textField(key, label, type = 'input', sublabel = '') {
  const val = esc(cmsData.texts[key] || '');
  const sub = sublabel ? `<span class="form-sublabel">${sublabel}</span>` : '';
  if (type === 'textarea') {
    return `<div class="form-group"><label class="form-label">${label} ${sub}</label><textarea class="form-textarea cms-text" data-key="${key}" rows="3">${val}</textarea></div>`;
  }
  return `<div class="form-group"><label class="form-label">${label} ${sub}</label><input class="form-input cms-text" data-key="${key}" value="${val}"></div>`;
}

function imgField(key, label) {
  const src = cmsData.images[key] || '';
  const defaultImages = {
    'hero-image': 'images/0AB4E7F1-6479-4BFF-9764-D073AFA1709F.PNG',
    'story-image': 'images/A4CF0064-0659-4078-B49D-6EA8FE76D7CB.PNG',
    'about-s1-image': 'images/A4CF0064-0659-4078-B49D-6EA8FE76D7CB.PNG',
    'about-s2-image': 'images/514DC122-B9F5-4C52-B997-32BBFADB98BF.PNG',
    'about-sust-image': 'images/5B4A921E-6D3D-4879-9A23-A5477AEAE2E2.PNG',
    'product-main-image': 'images/0AB4E7F1-6479-4BFF-9764-D073AFA1709F.PNG',
  };
  const displaySrc = src || defaultImages[key] || '';
  return `
    <div class="form-group">
      <label class="form-label">${label}</label>
      <div class="image-upload-zone" data-img-key="${key}" onclick="triggerUpload('${key}')">
        ${displaySrc ? `
          <div class="img-preview-wrap">
            <img src="${displaySrc}" alt="${label}">
            <div class="img-overlay">
              <button onclick="event.stopPropagation();triggerUpload('${key}')">Change</button>
              ${src ? `<button class="del" onclick="event.stopPropagation();removeImg('${key}')">Remove</button>` : ''}
            </div>
          </div>
        ` : `
          <div class="upload-empty"><div class="upload-icon">+</div><span>Upload Image</span></div>
        `}
      </div>
      <input type="file" id="file-${key}" class="hidden-file" accept="image/*" onchange="handleUpload(event,'${key}')">
    </div>`;
}

function card(icon, title, body, id = '') {
  return `<div class="admin-card" ${id ? `id="${id}"` : ''}>
    <div class="card-header"><h2><span class="h-icon">${icon}</span>${title}</h2></div>
    <div class="card-body">${body}</div>
  </div>`;
}

function row(...cols) {
  return `<div class="form-row">${cols.join('')}</div>`;
}

function row3(...cols) {
  return `<div class="form-row-3">${cols.join('')}</div>`;
}

function saveBar() {
  return `<div class="save-bar"><button class="btn-admin btn-primary btn-lg" onclick="saveAllTexts()"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg> Save All Changes</button></div>`;
}

// === Renderers ===
function renderDashboard() {
  const totalKeys = Object.keys(DEFAULT_CONTENT.texts).length;
  const editedKeys = Object.keys(cmsData.texts).filter(k => cmsData.texts[k] !== DEFAULT_CONTENT.texts[k]).length;
  return `
    <div class="stats-grid">
      <div class="stat-card"><div class="stat-icon">📦</div><div class="stat-value">${products.length}</div><div class="stat-label">Products</div></div>
      <div class="stat-card"><div class="stat-icon">✏️</div><div class="stat-value">${totalKeys}</div><div class="stat-label">Editable Fields</div></div>
      <div class="stat-card"><div class="stat-icon">🔄</div><div class="stat-value">${editedKeys}</div><div class="stat-label">Customized</div></div>
      <div class="stat-card"><div class="stat-icon">🖼️</div><div class="stat-value">${Object.keys(cmsData.images).length}</div><div class="stat-label">Custom Images</div></div>
    </div>

    ${card('⚡', 'Quick Actions', `
      <div class="quick-actions">
        <button class="action-card" onclick="showSection('homepage')"><span class="a-icon">🏠</span><span class="a-title">Edit Homepage</span><span class="a-desc">Hero, products, story</span></button>
        <button class="action-card" onclick="showSection('products')"><span class="a-icon">📦</span><span class="a-title">Manage Products</span><span class="a-desc">${products.length} products</span></button>
        <button class="action-card" onclick="showSection('product-detail')"><span class="a-icon">🕯️</span><span class="a-title">Product Page</span><span class="a-desc">Detail page content</span></button>
        <button class="action-card" onclick="showSection('about')"><span class="a-icon">📖</span><span class="a-title">About Page</span><span class="a-desc">Story & process</span></button>
        <button class="action-card" onclick="showSection('testimonials')"><span class="a-icon">💬</span><span class="a-title">Testimonials</span><span class="a-desc">Customer reviews</span></button>
        <button class="action-card" onclick="showSection('global')"><span class="a-icon">🌐</span><span class="a-title">Global Settings</span><span class="a-desc">Footer, CTA, newsletter</span></button>
        <button class="action-card" onclick="window.open('index.html','_blank')"><span class="a-icon">👁️</span><span class="a-title">View Website</span><span class="a-desc">Open live site</span></button>
        <button class="action-card" onclick="showSection('settings')"><span class="a-icon">⚙️</span><span class="a-title">System</span><span class="a-desc">Export & import</span></button>
      </div>
    `)}

    ${card('📦', 'Recent Products', `
      <div class="admin-products-grid">
        ${products.slice(0, 6).map(p => `
          <div class="admin-product-card" onclick="showSection('products')">
            <div class="product-thumb"><img src="${p.image}" alt="${esc(p.name)}"></div>
            <div class="product-card-body">
              <h3>${esc(p.name)}</h3>
              <div class="scent">${esc(p.scent)}</div>
              <div class="price">$${esc(p.price)}</div>
            </div>
          </div>
        `).join('')}
      </div>
    `)}
  `;
}

function renderHomepage() {
  return `
    ${card('📢', 'Announcement Bar', textField('announcement', 'Banner Text', 'input', 'Shown at the top of every page'))}

    ${card('🏠', 'Hero Section', `
      <div class="form-row">
        <div>
          ${textField('hero-subtitle', 'Subtitle')}
          ${textField('hero-title', 'Main Heading', 'input', 'Use &lt;br&gt; for line break, &lt;em&gt; for italic')}
          ${textField('hero-desc', 'Description', 'textarea')}
          ${row(textField('hero-btn1', 'Primary Button'), textField('hero-btn2', 'Secondary Button'))}
        </div>
        <div>${imgField('hero-image', 'Hero Image')}</div>
      </div>
    `)}

    ${card('⭐', 'Featured Products Header', `
      ${textField('featured-subtitle', 'Subtitle')}
      ${textField('featured-title', 'Title')}
      ${textField('featured-desc', 'Description', 'textarea')}
    `)}

    ${card('📖', 'Brand Story', `
      <div class="form-row">
        <div>
          ${textField('story-subtitle', 'Subtitle')}
          ${textField('story-title', 'Title', 'input', 'Use &lt;br&gt; for line break')}
          ${textField('story-p1', 'Paragraph 1', 'textarea')}
          ${textField('story-quote', 'Quote')}
          ${textField('story-p2', 'Paragraph 2', 'textarea')}
        </div>
        <div>${imgField('story-image', 'Story Image')}</div>
      </div>
    `)}

    ${card('🌿', 'Values Section', `
      ${textField('values-subtitle', 'Section Subtitle')}
      ${textField('values-title', 'Section Title')}
      ${textField('values-desc', 'Section Description', 'textarea')}
      <hr class="divider">
      ${[1,2,3,4,5].map(i => row(textField(`value${i}-title`, `Value ${i} Title`), textField(`value${i}-desc`, `Value ${i} Description`))).join('')}
    `)}

    ${saveBar()}
  `;
}

function renderProductDetail() {
  return `
    ${card('🕯️', 'Product Information', `
      <div class="form-row">
        <div>
          ${textField('product-name', 'Product Name')}
          ${textField('product-tagline', 'Tagline / Quote')}
          ${textField('product-price', 'Price Display')}
          ${textField('product-desc', 'Full Description', 'textarea')}
        </div>
        <div>${imgField('product-main-image', 'Main Product Image')}</div>
      </div>
    `)}

    ${card('🌸', 'Scent Profile', `
      ${textField('product-scent-title', 'Section Title')}
      ${row3(
        textField('product-top-label', 'Top Label') + textField('product-top-note', 'Top Note'),
        textField('product-mid-label', 'Middle Label') + textField('product-mid-note', 'Middle Note'),
        textField('product-base-label', 'Base Label') + textField('product-base-note', 'Base Note')
      )}
    `)}

    ${card('📋', 'Specifications', `
      ${row(textField('spec1-title', 'Spec 1 Label'), textField('spec1-value', 'Spec 1 Value'))}
      ${row(textField('spec2-title', 'Spec 2 Label'), textField('spec2-value', 'Spec 2 Value'))}
      ${row(textField('spec3-title', 'Spec 3 Label'), textField('spec3-value', 'Spec 3 Value'))}
      ${row(textField('spec4-title', 'Spec 4 Label'), textField('spec4-value', 'Spec 4 Value'))}
    `)}

    ${card('🏷️', 'Badges & Buttons', `
      ${textField('product-handpoured', 'Handpoured Badge Text', 'textarea')}
      ${textField('product-cart-btn', 'Add to Cart Button Text')}
      ${row3(textField('trust1', 'Trust Badge 1'), textField('trust2', 'Trust Badge 2'), textField('trust3', 'Trust Badge 3'))}
    `)}

    ${card('💡', 'Related Products Section', `
      ${row(textField('related-subtitle', 'Section Subtitle'), textField('related-title', 'Section Title'))}
    `)}

    ${saveBar()}
  `;
}

function renderProducts() {
  return `
    <div class="products-toolbar">
      <div class="toolbar-info"><span class="count-badge">${products.length}</span> products total</div>
      <button class="btn-admin btn-primary" onclick="openProductModal()"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> Add Product</button>
    </div>

    <div class="admin-products-grid">
      ${products.map(p => `
        <div class="admin-product-card">
          <div class="product-thumb">
            <img src="${p.image}" alt="${esc(p.name)}">
            ${p.badge ? `<span class="p-badge">${esc(p.badge)}</span>` : ''}
          </div>
          <div class="product-card-body">
            <h3>${esc(p.name)}</h3>
            <div class="scent">${esc(p.scent)}</div>
            <div class="price">$${esc(p.price)}</div>
            <div class="product-card-actions">
              <button class="btn-admin btn-secondary btn-sm" onclick="openProductModal(${p.id})">Edit</button>
              <button class="btn-admin btn-danger btn-sm" onclick="deleteProduct(${p.id})">Delete</button>
            </div>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="modal-overlay" id="productModal">
      <div class="modal">
        <div class="modal-header">
          <h3 id="modalTitle">Add Product</h3>
          <button class="modal-close" onclick="closeProductModal()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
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
              <label class="form-label">Badge</label>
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
            <div class="image-upload-zone" id="prodImgZone" onclick="document.getElementById('prodImgInput').click()">
              <div class="upload-empty" id="prodImgEmpty"><div class="upload-icon">+</div><span>Upload Image</span></div>
              <div class="img-preview-wrap" id="prodImgPreview" style="display:none;"><img id="prodImgTag" src="" alt="Preview"></div>
            </div>
            <input type="file" class="hidden-file" id="prodImgInput" accept="image/*">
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
    ${card('💬', 'Section Header', `
      ${textField('testimonials-subtitle', 'Subtitle')}
      ${textField('testimonials-title', 'Title')}
    `)}

    ${[1,2,3].map(i => card('⭐', `Review #${i}`, `
      ${textField(`review${i}-text`, 'Review Text', 'textarea')}
      ${row(textField(`review${i}-name`, 'Customer Name'), textField(`review${i}-location`, 'Location'))}
    `)).join('')}

    ${saveBar()}
  `;
}

function renderAbout() {
  return `
    ${card('🏔️', 'About Hero', `
      ${textField('about-subtitle', 'Page Subtitle')}
      ${textField('about-hero-title', 'Hero Title', 'input', 'Use &lt;br&gt; for line break')}
      ${textField('about-hero-desc', 'Hero Description', 'textarea')}
    `)}

    ${card('📖', 'Story Section 1 — How It Began', `
      <div class="form-row">
        <div>
          ${textField('about-s1-title', 'Title')}
          ${textField('about-s1-p1', 'Paragraph 1', 'textarea')}
          ${textField('about-s1-p2', 'Paragraph 2', 'textarea')}
          ${textField('about-s1-p3', 'Paragraph 3', 'textarea')}
        </div>
        <div>${imgField('about-s1-image', 'Section Image')}</div>
      </div>
    `)}

    ${card('✨', 'Story Section 2 — The Craft', `
      <div class="form-row">
        <div>
          ${textField('about-s2-title', 'Title')}
          ${textField('about-s2-p1', 'Paragraph 1', 'textarea')}
          ${textField('about-s2-p2', 'Paragraph 2', 'textarea')}
          ${textField('about-s2-p3', 'Paragraph 3', 'textarea')}
        </div>
        <div>${imgField('about-s2-image', 'Section Image')}</div>
      </div>
    `)}

    ${card('🔄', 'Process Steps', `
      ${textField('process-subtitle', 'Section Subtitle')}
      ${textField('process-title', 'Section Title')}
      ${textField('process-desc', 'Section Description', 'textarea')}
      <hr class="divider">
      ${[1,2,3,4].map(i => row(textField(`process${i}-title`, `Step ${i} Title`), textField(`process${i}-desc`, `Step ${i} Description`))).join('')}
    `)}

    ${card('🌍', 'Sustainability', `
      <div class="form-row">
        <div>
          ${textField('about-sust-title', 'Title')}
          ${textField('about-sust-p1', 'Paragraph 1', 'textarea')}
          ${textField('about-sust-p2', 'Paragraph 2', 'textarea')}
          ${textField('about-sust-p3', 'Paragraph 3', 'textarea')}
        </div>
        <div>${imgField('about-sust-image', 'Section Image')}</div>
      </div>
    `)}

    ${card('🌿', 'About Page Values', `
      ${row(textField('about-values-subtitle', 'Subtitle'), textField('about-values-title', 'Title'))}
      <hr class="divider">
      ${[1,2,3,4,5].map(i => row(textField(`about-val${i}-title`, `Value ${i} Title`), textField(`about-val${i}-desc`, `Value ${i} Description`))).join('')}
    `)}

    ${card('📣', 'About Page CTA', `
      ${textField('about-cta-title', 'CTA Title')}
      ${textField('about-cta-desc', 'CTA Description', 'textarea')}
      ${textField('about-cta-btn', 'Button Text')}
    `)}

    ${saveBar()}
  `;
}

function renderGlobal() {
  return `
    ${card('📢', 'Announcement Bar', textField('announcement', 'Banner Text', 'input', 'Shown at the top of every page'))}

    ${card('📣', 'Homepage CTA Section', `
      ${textField('cta-title', 'CTA Heading', 'input', 'Use &lt;br&gt; for line break')}
      ${textField('cta-desc', 'CTA Description', 'textarea')}
      ${textField('cta-btn', 'CTA Button Text')}
    `)}

    ${card('📧', 'Newsletter Section', `
      ${textField('newsletter-subtitle', 'Subtitle')}
      ${textField('newsletter-title', 'Title')}
      ${textField('newsletter-desc', 'Description', 'textarea')}
    `)}

    ${card('🛍️', 'Shop Page Header', `
      ${textField('shop-title', 'Page Title')}
      ${textField('shop-desc', 'Page Description', 'textarea')}
    `)}

    ${card('🔗', 'Footer', `
      ${textField('footer-desc', 'Footer Description', 'textarea')}
      ${textField('footer-copyright', 'Copyright Text')}
    `)}

    ${saveBar()}
  `;
}

function renderSettings() {
  return `
    ${card('💾', 'Data Management', `
      <p style="color:var(--admin-text-secondary);font-size:0.88rem;margin-bottom:20px;">
        Back up, restore, or reset all website content. Export creates a JSON file with all your customizations.
      </p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        <button class="btn-admin btn-secondary" onclick="exportData()"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> Export Backup</button>
        <button class="btn-admin btn-secondary" onclick="document.getElementById('importInput').click()"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg> Import Backup</button>
        <button class="btn-admin btn-danger" onclick="resetData()"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 102.13-9.36L1 10"/></svg> Reset to Default</button>
      </div>
      <input type="file" id="importInput" accept=".json" style="display:none" onchange="importData(event)">
    `)}

    ${card('🔗', 'Preview Pages', `
      <div class="quick-actions" style="grid-template-columns:repeat(4,1fr);">
        <a href="index.html" target="_blank" class="action-card"><span class="a-icon">🏠</span><span class="a-title">Homepage</span></a>
        <a href="shop.html" target="_blank" class="action-card"><span class="a-icon">🛍️</span><span class="a-title">Shop</span></a>
        <a href="product.html" target="_blank" class="action-card"><span class="a-icon">🕯️</span><span class="a-title">Product</span></a>
        <a href="about.html" target="_blank" class="action-card"><span class="a-icon">📖</span><span class="a-title">About</span></a>
      </div>
    `)}

    ${card('ℹ️', 'System Info', `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:0.85rem;">
        <div style="color:var(--admin-text-muted);">Total Editable Fields</div><div>${Object.keys(DEFAULT_CONTENT.texts).length}</div>
        <div style="color:var(--admin-text-muted);">Products</div><div>${products.length}</div>
        <div style="color:var(--admin-text-muted);">Custom Images</div><div>${Object.keys(cmsData.images).length}</div>
        <div style="color:var(--admin-text-muted);">Storage Used</div><div>${((JSON.stringify(cmsData).length + JSON.stringify(products).length) / 1024).toFixed(1)} KB</div>
      </div>
    `)}
  `;
}

// === Event Binding ===
function bindSectionEvents() {
  document.querySelectorAll('.cms-text').forEach(input => {
    input.addEventListener('input', () => {
      cmsData.texts[input.dataset.key] = input.value;
      markUnsaved();
    });
  });
}

// === Save ===
function saveAllTexts() {
  document.querySelectorAll('.cms-text').forEach(input => {
    cmsData.texts[input.dataset.key] = input.value;
  });
  saveData();
  showToast('All changes saved successfully!', 'success');
}

// === Image Upload ===
function triggerUpload(key) { document.getElementById(`file-${key}`).click(); }

function handleUpload(event, key) {
  const file = event.target.files[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) { showToast('Max file size is 5MB', 'error'); return; }
  const reader = new FileReader();
  reader.onload = (e) => {
    cmsData.images[key] = e.target.result;
    saveData();
    showSection(currentSection);
    showToast('Image uploaded!', 'success');
  };
  reader.readAsDataURL(file);
}

function removeImg(key) {
  delete cmsData.images[key];
  saveData();
  showSection(currentSection);
  showToast('Image removed', 'info');
}

// === Product CRUD ===
function openProductModal(id = null) {
  editingProductId = id;
  document.getElementById('productModal').classList.add('active');
  document.getElementById('modalTitle').textContent = id ? 'Edit Product' : 'Add Product';

  if (id) {
    const p = products.find(x => x.id === id);
    if (p) {
      document.getElementById('prodName').value = p.name;
      document.getElementById('prodScent').value = p.scent;
      document.getElementById('prodPrice').value = p.price;
      document.getElementById('prodBadge').value = p.badge || '';
      if (p.image) {
        document.getElementById('prodImgEmpty').style.display = 'none';
        document.getElementById('prodImgPreview').style.display = 'block';
        document.getElementById('prodImgTag').src = p.image;
      }
    }
  } else {
    document.getElementById('prodName').value = '';
    document.getElementById('prodScent').value = '';
    document.getElementById('prodPrice').value = '';
    document.getElementById('prodBadge').value = '';
    document.getElementById('prodImgEmpty').style.display = '';
    document.getElementById('prodImgPreview').style.display = 'none';
  }

  document.getElementById('prodImgInput').onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      document.getElementById('prodImgEmpty').style.display = 'none';
      document.getElementById('prodImgPreview').style.display = 'block';
      document.getElementById('prodImgTag').src = ev.target.result;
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
  const imgSrc = document.getElementById('prodImgTag').src;

  if (!name || !price) { showToast('Name and price are required', 'error'); return; }

  if (editingProductId) {
    const idx = products.findIndex(p => p.id === editingProductId);
    if (idx >= 0) {
      products[idx] = { ...products[idx], name, scent, price, badge };
      if (imgSrc && !imgSrc.endsWith('admin.html')) products[idx].image = imgSrc;
    }
  } else {
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    products.push({ id: newId, name, scent, price, badge, image: imgSrc && !imgSrc.endsWith('admin.html') ? imgSrc : 'images/0AB4E7F1-6479-4BFF-9764-D073AFA1709F.PNG' });
  }

  saveData();
  closeProductModal();
  showSection('products');
  showToast(editingProductId ? 'Product updated!' : 'Product added!', 'success');
}

function deleteProduct(id) {
  if (!confirm('Delete this product?')) return;
  products = products.filter(p => p.id !== id);
  saveData();
  showSection('products');
  showToast('Product deleted', 'info');
}

// === Import / Export / Reset ===
function exportData() {
  const blob = new Blob([JSON.stringify({ cms: cmsData, products }, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `diianova-backup-${new Date().toISOString().slice(0,10)}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  showToast('Backup exported!', 'success');
}

function importData(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (data.cms) { cmsData = data.cms; localStorage.setItem(STORAGE_KEY, JSON.stringify(cmsData)); }
      if (data.products) { products = data.products; localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products)); }
      showSection(currentSection);
      showToast('Data imported!', 'success');
    } catch(err) { showToast('Invalid file', 'error'); }
  };
  reader.readAsText(file);
}

function resetData() {
  if (!confirm('Reset ALL content to defaults? This cannot be undone.')) return;
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(PRODUCTS_KEY);
  cmsData = JSON.parse(JSON.stringify(DEFAULT_CONTENT));
  products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  showSection(currentSection);
  showToast('Reset to defaults', 'info');
}

// === Toast ===
function showToast(message, type = 'success') {
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icons = { success: '✓', error: '✕', info: 'i' };
  toast.innerHTML = `<span class="toast-icon">${icons[type]}</span>${message}`;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 400); }, 3000);
}
