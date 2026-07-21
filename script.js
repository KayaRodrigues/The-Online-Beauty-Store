function openNav() {
  document.getElementById("mySidenav").style.width = "200px";
}

function closeNav() {
  document.getElementById("mySidenav").style.width = "0";
}
let cart = [];


function addToCart(productName, price) {

cart.push({
name: productName,
price: price
});

localStorage.setItem("cart", JSON.stringify(cart));

alert(productName + " added to cart!");

}
function displayCart(){

let cartItems = document.getElementById("cart-items");

let total = 0;


let savedCart = JSON.parse(localStorage.getItem("cart")) || [];


cartItems.innerHTML = "";


savedCart.forEach(function(product,index){


cartItems.innerHTML +=

"<p>" 
+ product.name +
" £" + product.price.toFixed(2) +
" <button onclick='removeItem("+index+")'>Remove</button></p>";


total += product.price;


});


document.getElementById("total").innerHTML =
"Total: £" + total.toFixed(2);

}



function removeItem(index){

let savedCart = JSON.parse(localStorage.getItem("cart")) || [];


savedCart.splice(index,1);


localStorage.setItem("cart", JSON.stringify(savedCart));


displayCart();

}
if(document.getElementById("cart-items")){
displayCart();
}