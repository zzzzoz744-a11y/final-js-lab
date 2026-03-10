let products = [
{ id:"P01", name:"Keyboard", price:500, stock:10 },
{ id:"P02", name:"Mouse", price:300, stock:15 },
{ id:"P03", name:"Monitor", price:5000, stock:5 }
];

function renderProducts(){

let table = document.getElementById("productTable");
table.innerHTML="";

products.forEach(p => {

table.innerHTML += `
<tr>
<td>${p.id}</td>
<td>${p.name}</td>
<td>${p.price}</td>
<td>${p.stock}</td>
</tr>
`;

});

}

function buyProduct(){

let id = document.getElementById("productId").value;
let qty = Number(document.getElementById("quantity").value);

let product = products.find(p => p.id === id);

if(!product){
alert("Product not found");
return;
}

if(product.stock >= qty){
product.stock -= qty;
renderProducts();
}
else{
alert("สินค้าไม่เพียงพอ");
}

}

renderProducts();