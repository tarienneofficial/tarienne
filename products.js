var PRODUCTS = [
  { value: "Nivora Galerie: 30-Day Affirmation Cards - Everyday Calm",                label: "30-Day Affirmation Cards – Everyday Calm",       brand: "Nivora Galerie",    price: 299, priceLabel: "₹299",        free: false },
  { value: "Nivora Galerie: 30-Day Affirmation Cards - Confidence and Growth",        label: "30-Day Affirmation Cards – Confidence & Growth",  brand: "Nivora Galerie",    price: 299, priceLabel: "₹299",        free: false },
  { value: "Nivora Galerie: 31-Day Affirmation Cards - A Month of Intentional Living",label: "31-Day Affirmation Cards – Intentional Living",   brand: "Nivora Galerie",    price: 349, priceLabel: "₹349",        free: false },
  { value: "Nivora Galerie: Printable - Korean Sticker Pack",                         label: "Printable Korean Sticker Pack",                  brand: "Nivora Galerie",    price: 199, priceLabel: "₹199",        free: false },
  { value: "Nivora Galerie: Printable - Malayalam Sticker Pack",                      label: "Printable Malayalam Sticker Pack",               brand: "Nivora Galerie",    price: 199, priceLabel: "₹199",        free: false },
  { value: "Nivora Galerie: Free Korean WhatsApp Sticker Pack",                       label: "Korean WhatsApp Sticker Pack",                   brand: "Nivora Galerie",    price: 0,   priceLabel: "FREE 🎉",     free: true  },
  { value: "Nivora Galerie: Free Malayalam WhatsApp Sticker Pack",                    label: "Malayalam WhatsApp Sticker Pack",                brand: "Nivora Galerie",    price: 0,   priceLabel: "FREE 🎉",     free: true  },
  { value: "The Elite Giftlab: Custom Gift Box",                                      label: "Custom Gift Box",                                brand: "The Elite Giftlab", price: 0,   priceLabel: "On request",  free: false }
];

function buildProductList(containerId) {
  var container = document.getElementById(containerId);
  if (!container) return;

  var html = '<style>'
    + '.prow { display:flex; align-items:center; gap:14px; padding:14px 16px; border:1px solid #e0e0e0; border-radius:6px; margin-bottom:8px; background:white; cursor:pointer; }'
    + '.prow:hover { border-color:#EB5900; }'
    + '.prow.checked { border-color:#EB5900; background:#FFF3EC; }'
    + '.prow input[type=checkbox] { width:20px; height:20px; min-width:20px; cursor:pointer; accent-color:#EB5900; }'
    + '.prow-text { flex:1; font-size:13px; font-weight:500; color:#2A2A2A; line-height:1.3; }'
    + '.prow-brand { font-size:10px; color:#888; margin-top:3px; }'
    + '.prow-price { font-size:14px; font-weight:700; color:#EB5900; flex-shrink:0; }'
    + '.prow-price.free { color:#2E7D32; }'
    + '.prow-price.onreq { color:#888; font-size:12px; }'
    + '</style>';

  PRODUCTS.forEach(function(p, i) {
    var priceClass = p.free ? 'free' : (p.price === 0 ? 'onreq' : '');
    html += '<div class="prow" id="prow-' + i + '" onclick="handleRowClick(event,' + i + ')">'
      + '<input type="checkbox" id="pcb-' + i + '" onchange="handleCheckChange(' + i + ')" value="' + p.value + '">'
      + '<div class="prow-text">' + p.label + '<div class="prow-brand">' + p.brand + '</div></div>'
      + '<div class="prow-price ' + priceClass + '">' + p.priceLabel + '</div>'
      + '</div>';
  });

  container.innerHTML = html;
}

function handleRowClick(event, i) {
  // If click was directly on checkbox, let it handle itself
  if (event.target.tagName === 'INPUT') return;
  var cb = document.getElementById('pcb-' + i);
  cb.checked = !cb.checked;
  updateRowStyle(i, cb.checked);
  updateOrderSummary();
}

function handleCheckChange(i) {
  var cb = document.getElementById('pcb-' + i);
  updateRowStyle(i, cb.checked);
  updateOrderSummary();
}

function updateRowStyle(i, isChecked) {
  var row = document.getElementById('prow-' + i);
  if (isChecked) {
    row.classList.add('checked');
  } else {
    row.classList.remove('checked');
  }
}

function getSelectedProducts() {
  var result = [];
  PRODUCTS.forEach(function(p, i) {
    var cb = document.getElementById('pcb-' + i);
    if (cb && cb.checked) result.push(p);
  });
  return result;
}

function updateOrderSummary() {
  var items   = getSelectedProducts();
  var summDiv = document.getElementById('orderSummary');
  var itemDiv = document.getElementById('summaryItems');
  var totalEl = document.getElementById('summaryTotal');
  if (!summDiv) return;

  if (items.length === 0) { summDiv.style.display = 'none'; return; }

  summDiv.style.display = 'block';
  var total = 0;
  var html  = '';
  items.forEach(function(p) {
    total += p.price;
    var pt = p.price === 0 ? '<span style="color:#2E7D32;font-weight:600;">FREE</span>' : '₹' + p.price;
    html += '<div style="display:flex;justify-content:space-between;padding:4px 0;font-size:12px;"><span>' + p.label + '</span><span>' + pt + '</span></div>';
  });
  itemDiv.innerHTML = html;
  totalEl.textContent = total === 0 ? 'FREE' : '₹' + total.toLocaleString('en-IN');
}

function submitOrder(formId, wrapId, successId, lang) {
  var items = getSelectedProducts();
  if (items.length === 0) {
    alert(lang === 'mal' ? 'ദയവായി ഒരു ഉൽപ്പന്നമെങ്കിലും തിരഞ്ഞെടുക്കൂ.' : 'Please select at least one product.');
    return;
  }

  var form      = document.getElementById(formId);
  var firstName = form.querySelector('[name="firstName"]').value.trim();
  var lastName  = form.querySelector('[name="lastName"]') ? form.querySelector('[name="lastName"]').value.trim() : '';
  var email     = form.querySelector('[name="email"]').value.trim();
  var phone     = form.querySelector('[name="phone"]') ? form.querySelector('[name="phone"]').value.trim() : '';
  var notes     = form.querySelector('[name="notes"]') ? form.querySelector('[name="notes"]').value.trim() : '';

  if (!firstName || !email) {
    alert(lang === 'mal' ? 'പേരും ഇമെയിലും നൽകൂ.' : 'Please fill in your name and email.');
    return;
  }

  var productNames   = items.map(function(p){ return p.value; }).join(', ');
  var productAmounts = items.map(function(p){ return p.price; }).join('|');

  var body = 'form-name=' + encodeURIComponent(formId === 'orderForm' ? 'order' : 'order-mal')
    + '&firstName='  + encodeURIComponent(firstName)
    + '&lastName='   + encodeURIComponent(lastName)
    + '&email='      + encodeURIComponent(email)
    + '&phone='      + encodeURIComponent(phone)
    + '&notes='      + encodeURIComponent(notes)
    + '&products='   + encodeURIComponent(productNames)
    + '&amounts='    + encodeURIComponent(productAmounts);

  fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body
  })
  .then(function() {
    document.getElementById(wrapId).style.display   = 'none';
    document.getElementById(successId).style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  })
  .catch(function() {
    alert('Something went wrong. Please try again or contact us on WhatsApp.');
  });
}

document.addEventListener('DOMContentLoaded', function() {
  if (document.getElementById('productListEn'))  buildProductList('productListEn');
  if (document.getElementById('productListMal')) buildProductList('productListMal');
});
