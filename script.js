// ── Helpers (provided — do not modify) ──────────────────────────────────────
//
// These four functions manage the loading indicator and error panel in index.html.
// Read them now so you know what they do — you will call them in Tasks 3–5.

function showLoading() {
  document.getElementById('loading').style.display = 'flex';
}

function hideLoading() {
  document.getElementById('loading').style.display = 'none';
}

function showError(message) {
  const errorEl = document.getElementById('error');
  const messageEl = document.getElementById('error-message');
  errorEl.style.display = 'block';
  messageEl.textContent = message;
}

function hideError() {
  const errorEl = document.getElementById('error');
  const messageEl = document.getElementById('error-message');
  errorEl.style.display = 'none';
  messageEl.textContent = '';
}


// ── Task 1 – fetchProducts ──────────────────────────────────────────────────────

async function fetchProducts() {
  const response = await fetch('https://dummyjson.com/products');
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  const data = await response.json();
  return data.products;
}


function displayProducts(products) {
  const container = document.getElementById('product-list');


  container.innerHTML = '';


  products.forEach(product => {

    const card = document.createElement('div');
    card.className = 'product-card';


    const category = document.createElement('span');
    category.className = 'product-category';
    category.textContent = product.category;

    const title = document.createElement('h3');
    title.textContent = product.title;

    card.appendChild(category);
    card.appendChild(title);


    container.appendChild(card);
  });
}




async function loadProducts() {
  showLoading();
  try {



    const products = await fetchProducts();
    displayProducts(products);
  } catch (error) {

    console.error(error);
    showError('Unable to load products. Please check your connection and try again.');
  } finally {

    hideLoading();
  }
}

loadProducts();

document.getElementById('refresh-btn').addEventListener('click', loadProducts);

async function fetchDog() {
  const response = await fetch('https://dog.ceo/api/breeds/image/random');
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return await response.json();
}


function displayDog(data) {
  const output = document.getElementById('dog-output');
  output.innerHTML = '';


  const breedSegment = data.message.split('/breeds/')[1].split('/')[0];

  const parts = breedSegment.split('-');
  const breedName = parts.reverse().join(' ');

  const caption = document.createElement('h3');
  caption.textContent = breedName;

  const img = document.createElement('img');
  img.src = data.message;
  img.alt = `A ${breedName} dog`;
  img.style.maxWidth = '100%';

  output.appendChild(caption);
  output.appendChild(img);
}


async function loadDog() {
  const loading = document.getElementById('dog-loading');
  const error = document.getElementById('dog-error');
  loading.style.display = 'block';
  error.textContent = '';
  try {
    const data = await fetchDog();
    displayDog(data);
  } catch (err) {
    console.error(err);
    error.textContent = 'Unable to load a dog right now. Please try again.';
  } finally {
    loading.style.display = 'none';
  }
}


document.getElementById('dog-btn').addEventListener('click', loadDog);


