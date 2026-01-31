const products = [
  {name:"Laptop", price:60000, rating:4.5, category:"electronics"},
  {name:"Smartphone", price:30000, rating:4.6, category:"electronics"},
  {name:"Headphones", price:2000, rating:4.2, category:"electronics"},
  {name:"Smart Watch", price:5000, rating:4.1, category:"electronics"},
  {name:"T-Shirt", price:800, rating:4.0, category:"fashion"},
  {name:"Jeans", price:1500, rating:4.3, category:"fashion"},
  {name:"Jacket", price:2500, rating:4.4, category:"fashion"},
  {name:"Shoes", price:3000, rating:4.5, category:"fashion"},
  {name:"Novel Book", price:400, rating:4.7, category:"books"},
  {name:"Comics", price:300, rating:4.2, category:"books"},
  {name:"Notebook", price:150, rating:4.0, category:"books"},
  {name:"Study Guide", price:500, rating:4.6, category:"books"},
  {name:"Chair", price:2000, rating:4.1, category:"home"},
  {name:"Table", price:3500, rating:4.2, category:"home"},
  {name:"Lamp", price:1200, rating:4.3, category:"home"},
  {name:"Curtains", price:900, rating:4.0, category:"home"},
  {name:"Mixer", price:4000, rating:4.4, category:"home"},
  {name:"Camera", price:45000, rating:4.6, category:"electronics"},
  {name:"Backpack", price:1800, rating:4.3, category:"fashion"},
  {name:"Wall Clock", price:700, rating:4.1, category:"home"}
];

const productList = document.getElementById("productList");

function displayProducts(list) {
  productList.innerHTML = "";
  list.forEach(p => {
    productList.innerHTML += `
      <div class="card">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <p>⭐ ${p.rating}</p>
        <p>${p.category}</p>
        <button>Add to Cart</button>
      </div>`;
  });
}

displayProducts(products);

document.getElementById("categoryFilter").addEventListener("change", filter);
document.getElementById("search").addEventListener("input", filter);
document.getElementById("sortPrice").addEventListener("change", filter);
document.getElementById("sortRating").addEventListener("change", filter);

function filter() {
  let filtered = [...products];
  const category = categoryFilter.value;
  const search = document.getElementById("search").value.toLowerCase();

  if (category !== "all")
    filtered = filtered.filter(p => p.category === category);

  if (search)
    filtered = filtered.filter(p => p.name.toLowerCase().includes(search));

  if (sortPrice.value === "low")
    filtered.sort((a,b) => a.price - b.price);
  if (sortPrice.value === "high")
    filtered.sort((a,b) => b.price - a.price);

  if (sortRating.value === "high")
    filtered.sort((a,b) => b.rating - a.rating);

  displayProducts(filtered);
}
