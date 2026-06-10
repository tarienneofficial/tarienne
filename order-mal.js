var prices = {
  'Nivora Galerie: 30-Day Affirmation Cards - Everyday Calm': 299,
  'Nivora Galerie: 30-Day Affirmation Cards - Confidence and Growth': 299,
  'Nivora Galerie: 31-Day Affirmation Cards - A Month of Intentional Living': 349,
  'Nivora Galerie: Printable - Korean Sticker Pack': 199,
  'Nivora Galerie: Printable - Malayalam Sticker Pack': 199,
  'Nivora Galerie: Free Korean WhatsApp Sticker Pack': 0,
  'Nivora Galerie: Free Malayalam WhatsApp Sticker Pack': 0,
  'The Elite Giftlab: Custom Gift Box': 0
};

var shortNames = {
  'Nivora Galerie: 30-Day Affirmation Cards - Everyday Calm': 'Affirmation Cards – Everyday Calm',
  'Nivora Galerie: 30-Day Affirmation Cards - Confidence and Growth': 'Affirmation Cards – Confidence & Growth',
  'Nivora Galerie: 31-Day Affirmation Cards - A Month of Intentional Living': 'Affirmation Cards – Intentional Living',
  'Nivora Galerie: Printable - Korean Sticker Pack': 'Korean Sticker Pack (Printable)',
  'Nivora Galerie: Printable - Malayalam Sticker Pack': 'Malayalam Sticker Pack (Printable)',
  'Nivora Galerie: Free Korean WhatsApp Sticker Pack': 'Korean WhatsApp Stickers (സൗജന്യം)',
  'Nivora Galerie: Free Malayalam WhatsApp Sticker Pack': 'Malayalam WhatsApp Stickers (സൗജന്യം)',
  'The Elite Giftlab: Custom Gift Box': 'Custom Gift Box (വില അന്വേഷിക്കൂ)'
};

function updateSummaryMal() {
  var checkboxes = document.querySelectorAll('input[name="products"]:checked');
  var summaryDiv = document.getElementById('orderSummaryMal');
  var itemsDiv = document.getElementById('summaryItemsMal');
  var totalEl = document.getElementById('summaryTotalMal');

  if (checkboxes.length === 0) { summaryDiv.style.display = 'none'; return; }

  summaryDiv.style.display = 'block';
  var total = 0;
  var html = '';

  checkboxes.forEach(function(cb) {
    var price = prices[cb.value] || 0;
    total += price;
    var name = shortNames[cb.value] || cb.value;
    var priceText = price === 0 ? '<span style="color:#2E7D32;font-weight:600;">സൗജന്യം</span>' : '₹' + price;
    html += '<div style="display:flex;justify-content:space-between;padding:3px 0;"><span>' + name + '</span><span>' + priceText + '</span></div>';
  });

  itemsDiv.innerHTML = html;
  totalEl.textContent = total === 0 ? 'സൗജന്യം' : '₹' + total.toLocaleString('en-IN');
}

document.addEventListener('DOMContentLoaded', function() {
  var checkboxes = document.querySelectorAll('input[name="products"]');
  checkboxes.forEach(function(cb) { cb.addEventListener('change', updateSummaryMal); });

  var form = document.getElementById('orderFormMal');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      var checked = document.querySelectorAll('input[name="products"]:checked');
      if (checked.length === 0) { alert('ദയവായി ഒരു ഉൽപ്പന്നമെങ്കിലും തിരഞ്ഞെടുക്കൂ.'); return; }
      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString()
      })
      .then(function() {
        document.getElementById('formWrap').style.display = 'none';
        document.getElementById('formSuccessMal').style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      })
      .catch(function() { form.submit(); });
    });
  }
});

function toggleCheck(label) {
  var cb = label.querySelector('input[type="checkbox"]');
  if (event && event.target === cb) return;
  cb.checked = !cb.checked;
  if (cb.checked) {
    label.style.borderColor = '#EB5900';
    label.style.background = '#FFF3EC';
  } else {
    label.style.borderColor = 'rgba(0,0,0,0.1)';
    label.style.background = '';
  }
  updateSummaryMal();
}
