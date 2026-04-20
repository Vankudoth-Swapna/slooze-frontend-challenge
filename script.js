function login() {
  let email = document.getElementById("email").value;

  if (email === "manager@gmail.com") {
    localStorage.setItem("role", "manager");
    window.location.href = "dashboard.html";
  } else {
    localStorage.setItem("role", "user");
    window.location.href = "products.html";
  }
}

if (window.location.pathname.includes("dashboard.html")) {
  let role = localStorage.getItem("role");

  if (role !== "manager") {
    alert("Access Denied");
    window.location.href = "index.html";
  } else {
    document.getElementById("roleText").innerText = "Welcome Manager";
  }
}

let products = JSON.parse(localStorage.getItem("products")) || ["Rice", "Sugar", "Oil"];

function loadProducts() {
  let list = document.getElementById("productList");
  if (!list) return;

  list.innerHTML = "";
  products.forEach(p => {
    let li = document.createElement("li");
    li.innerText = p;
    list.appendChild(li);
  });
}

function addProduct() {
  let input = document.getElementById("productName");
  let name = input.value;
  if (name) {
    products.push(name);
    localStorage.setItem("products", JSON.stringify(products));
    input.value = "";
    loadProducts();
  }
}

function logout() {
  localStorage.clear();
  window.location.href = "index.html";
}

window.onload = function () {
  loadProducts();
  let role = localStorage.getItem("role");
  
  if (role !== "manager") {
    let input = document.getElementById("productName");
    let btn = document.querySelector("button[onclick='addProduct()']");

    if(input) input.style.display = "none";
    if(btn) btn.style.display = "none";
  }

  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
  }
};

function toggleDarkMode() {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
}
