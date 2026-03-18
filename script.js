const API = "http://localhost:5000/products";

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let selectedProduct=null;

async function loadProducts(){

const res = await fetch(API);
const products = await res.json();

const container = document.getElementById("products");

container.innerHTML="";

products.forEach(p=>{

const div=document.createElement("div");
div.className="product";

div.innerHTML=`

<img src="${p.image}">

<h3>${p.name}</h3>

<div class="rating">⭐⭐⭐⭐☆</div>

<p>₹${p.price}</p>

<button onclick='event.stopPropagation(); addToCart(${JSON.stringify(p)})'>Add to Cart</button>

`;

div.onclick=()=>openProduct(p);

container.appendChild(div);

});

}

function openProduct(product){

selectedProduct=product;

document.getElementById("productModal").style.display="flex";

document.getElementById("modalImage").src=product.image;
document.getElementById("modalName").innerText=product.name;
document.getElementById("modalPrice").innerText="₹"+product.price;

}

function closeModal(){

document.getElementById("productModal").style.display="none";

}

function addToCartFromModal(){

let qty=document.getElementById("quantity").value;

for(let i=0;i<qty;i++){

cart.push(selectedProduct);

}

localStorage.setItem("cart",JSON.stringify(cart));

updateCart();

closeModal();

}

function addToCart(product){

cart.push(product);

localStorage.setItem("cart",JSON.stringify(cart));

updateCart();

}

function updateCart(){

const cartDiv=document.getElementById("cartItems");

cartDiv.innerHTML="";

let total=0;

cart.forEach((item,index)=>{

total+=item.price;

const div=document.createElement("div");

div.className="cart-item";

div.innerHTML=`

${item.name} - ₹${item.price}

<button onclick="removeItem(${index})">X</button>

`;

cartDiv.appendChild(div);

});

document.getElementById("total").innerText=total;

document.getElementById("count").innerText=cart.length;

}

function removeItem(index){

cart.splice(index,1);

localStorage.setItem("cart",JSON.stringify(cart));

updateCart();

}

function toggleCart(){

document.getElementById("cartSidebar").classList.toggle("active");

}

document.getElementById("searchInput").addEventListener("keyup",function(){

const input=this.value.toLowerCase();

const products=document.querySelectorAll(".product");

products.forEach(p=>{

const name=p.querySelector("h3").innerText.toLowerCase();

p.style.display=name.includes(input)?"block":"none";

});

});

loadProducts();
updateCart();