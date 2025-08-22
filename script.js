const images = [
        'img/Chair (1).webp',
        'img/Chair (2).webp',
        'img/Chair (3).webp',
        'img/Chair (4).webp',
        'img/Chair (5).webp'
      ];

const basePrice = 10;
let cart = [];
let currentImage = 0;

const imageMap = {
  '16"_black': 0,
  '18"_red': 1,
  '>20"_pink': 2,
  '18"_blue': 3,
};


function changeImageTo(index) {
  const mainImg = document.querySelector('img[alt="Main Image"]');
  const previewImg = document.getElementById('variationImagePreview');
  const popup = document.getElementById('imagePreviewPopup');

  if (!images[index]) return;

  if (mainImg) mainImg.src = images[index];
  if (previewImg && popup) {
    previewImg.src = images[index];
    popup.classList.remove('hidden');
  }
}

function updateVariationImage() {
  const compression = document.getElementById('compressionSelect')?.value.trim().toLowerCase();
  const color = document.getElementById('variationColorSelect')?.value.trim().toLowerCase();
  const key = `${compression}_${color}`;
  const index = imageMap[key];

  if (index !== undefined) {
    changeImageTo(index);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // ✅ Event listeners for variation changes
  document.getElementById("compressionSelect")?.addEventListener("change", updateVariationImage);
  document.getElementById("variationColorSelect")?.addEventListener("change", updateVariationImage);

  // ✅ Display cart preview details if data exists
  const data = JSON.parse(localStorage.getItem("selectedCartItem"));

  if (data) {
    const quantityInput = document.getElementById("quantityInfo");
    const unitPrice = parseFloat(data.price) || 1728.00;
    const initialQuantity = parseInt(data.quantity) || 1;
    const total = unitPrice * initialQuantity;

    // Set base product info
    document.getElementById("previewImage").src = data.image;
    document.getElementById("productName").textContent =
      "Comforter with MaxiComfort Medium Reclining Lift Chair Golden Technologies";

    // Display variations
    const details = [
      ["Color", data.color],
      ["Chair Recliner Size", data.reclinerSize],
      ["Weight Capacity", data.weightCapacity],
      ["Fabric", data.fabric]
    ];

    const infoContainer = document.getElementById("variationDetails");
    infoContainer.innerHTML = "";
    details.forEach(([label, value]) => {
      const p = document.createElement("p");
      p.className = "text-sm text-gray-600";
      p.innerHTML = `${label}: <span class="font-medium text-gray-800">${value || "-"}</span>`;
      infoContainer.appendChild(p);
    });

    // Stock and Shipping logic
    const colorLower = (data.color || "").toLowerCase();
    const stockInfo = document.getElementById("stockInfo");
    const shippingInfo = document.getElementById("shippingInfo");

    if (colorLower === "grey") {
      stockInfo.textContent = "Out of Stock";
      stockInfo.className = "inline-block text-xs font-semibold px-2 py-1 bg-red-100 text-red-700 rounded-full";
      shippingInfo.textContent = "No shippment available";
    } else {
      stockInfo.textContent = "In Stock";
      stockInfo.className = "inline-block text-xs font-semibold px-2 py-1 bg-green-100 text-green-700 rounded-full";
      shippingInfo.textContent = "Shippment inside US";
    }

    // Quantity and price
    document.getElementById("quantityInfo").value = initialQuantity;
    document.getElementById("priceTag").textContent = `$${total.toFixed(2)}`;
    document.getElementById("subtotalPrice").textContent = `$${total.toFixed(2)}`;
    document.getElementById("totalPrice").textContent = `$${total.toFixed(2)}`;

    // Live update on quantity change
    quantityInput.addEventListener("input", () => {
      const qty = parseInt(quantityInput.value) || 1;
      const newTotal = unitPrice * qty;
      document.getElementById("priceTag").textContent = `$${newTotal.toFixed(2)}`;
      document.getElementById("subtotalPrice").textContent = `$${newTotal.toFixed(2)}`;
      document.getElementById("totalPrice").textContent = `$${newTotal.toFixed(2)}`;
    });

    // Remove from cart
    document.getElementById("removeBtn").addEventListener("click", () => {
      localStorage.removeItem("selectedCartItem");
      document.getElementById("cartContent").innerHTML = `
        <div class="text-center col-span-3 bg-white p-8 rounded shadow">
          <p class="text-lg font-semibold text-gray-700 mb-4">Your cart is empty.</p>
          <a href="index.html" class="text-blue-600 hover:underline">Continue Shopping</a>
        </div>`;
    });
  }
});

function handleViewCart() {
  const color = document.getElementById('variationColorSelect')?.value || 'Brown';
  const reclinerSize = document.getElementById('cushionSelect')?.value || 'Medium';
  const weightCapacity = document.getElementById('capacitySelect')?.value || 'Up to 375lbs';
  const fabric = document.getElementById('fabricSelect')?.value || 'Coffee bean';
  const quantity = parseInt(document.getElementById('quantityInput')?.value || '1');
  const image = document.querySelector('img[alt="Main Image"]')?.src || '';

  const cartItem = {
    image,
    color,
    reclinerSize,
    weightCapacity,
    fabric,
    quantity,
    stock: (color.toLowerCase() === 'grey') ? 'Out of Stock' : 'In Stock',
    shipping: (color.toLowerCase() === 'grey') ? 'No shippment available' : 'Ships in 1–2 Business Days',
    price: 1728.00
  };

  localStorage.setItem('selectedCartItem', JSON.stringify(cartItem));
  window.location.href = 'cart-preview.html';
}


function toggleIcon(element) {
  const icon = element.querySelector('.icon');
  icon.textContent = icon.textContent === '✅' ? '❌' : '✅';
  element.classList.toggle('text-green-600');
  element.classList.toggle('text-red-500');
}

function scrollToVariationSection() {
  const section = document.getElementById("variationSection");
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
    const btn = document.getElementById("viewVariationsBtn");
    btn.classList.add('ring-4', 'ring-yellow-300');
    setTimeout(() => {
      btn.classList.remove('ring-4', 'ring-yellow-300');
    }, 600);
  }
}

function closeImagePreview() {
  const popup = document.getElementById('imagePreviewPopup');
  if (popup) popup.classList.add('hidden');
}
 

function toggleIcon(element) {
  const icon = element.querySelector('.icon');
  icon.textContent = icon.textContent === '✅' ? '❌' : '✅';
  element.classList.toggle('text-green-600');
  element.classList.toggle('text-red-500');
}

function toggleVariationPanel() {
  const panel = document.getElementById("variationPanel");
  panel.classList.toggle("translate-x-full");
  panel.classList.toggle("translate-x-0");
}

function openVariationPanel() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  toggleVariationPanel();
  const btn = document.getElementById('viewVariationsBtn');
  btn.classList.add('ring-4', 'ring-yellow-300');
  setTimeout(() => {
    btn.classList.remove('ring-4', 'ring-yellow-300');
  }, 600);
}

function scrollToVariationSection() {
  const section = document.getElementById("variationSection");
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
    const btn = document.getElementById("viewVariationsBtn");
    btn.classList.add('ring-4', 'ring-yellow-300');
    setTimeout(() => {
      btn.classList.remove('ring-4', 'ring-yellow-300');
    }, 600);
  }
}


function updateVariationImage() {
  const compression = document.getElementById('compressionSelect')?.value.trim().toLowerCase();
  const color = document.getElementById('variationColorSelect')?.value.trim().toLowerCase();
  const key = `${compression}_${color}`;
  const index = imageMap[key];

  if (index !== undefined) {
    changeImageTo(index);
  }
}

function closeImagePreview() {
  const popup = document.getElementById('imagePreviewPopup');
  if (popup) popup.classList.add('hidden');
}
 
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('compressionSelect')?.addEventListener('change', updateVariationImage);
  document.getElementById('variationColorSelect')?.addEventListener('change', updateVariationImage);
});