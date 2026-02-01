const products = [
  { name: "Smartphone", price: 15000, rating: 4.5, category: "electronics" },
  { name: "Laptop", price: 55000, rating: 4.7, category: "electronics" },
  { name: "Headphones", price: 2000, rating: 4.2, category: "electronics" },
  { name: "Smartwatch", price: 5000, rating: 4.1, category: "electronics" },
  { name: "Camera", price: 30000, rating: 4.6, category: "electronics" },

  { name: "T-Shirt", price: 800, rating: 4.0, category: "clothing" },
  { name: "Jeans", price: 1800, rating: 4.3, category: "clothing" },
  { name: "Jacket", price: 3500, rating: 4.5, category: "clothing" },
  { name: "Shoes", price: 2500, rating: 4.2, category: "clothing" },
  { name: "Cap", price: 400, rating: 3.9, category: "clothing" },

  { name: "Java Book", price: 600, rating: 4.6, category: "books" },
  { name: "Python Book", price: 700, rating: 4.7, category: "books" },
  { name: "DSA Book", price: 900, rating: 4.8, category: "books" },
  { name: "AI Book", price: 1200, rating: 4.5, category: "books" },
  { name: "Web Dev Book", price: 850, rating: 4.4, category: "books" }
];

const productList = document.getElementById("productList");

function displayProducts(items) {
  productList.innerHTML = "";

  items.forEach(product => {
    const div = document.createElement("div");
    div.innerHTML = `
      <h3>${product.name}</h3>
      <p>Price: ₹${product.price}</p>
      <p>Rating: ${product.rating}</p>
      <p>Category: ${product.category}</p>
      <hr>
    `;
    productList.appendChild(div);
  });
}

displayProducts(products);
