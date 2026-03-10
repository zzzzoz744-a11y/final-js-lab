    function calculateTax(){

let income = Number(document.getElementById("income").value);
let taxRate = 0;

if(income <= 150000){
taxRate = 0;
}
else if(income <= 300000){
taxRate = 0.05;
}
else if(income <= 500000){
taxRate = 0.10;
}
else{
taxRate = 0.15;
}

let tax = income * taxRate;
let net = income - tax;

document.getElementById("taxResult").innerText =
"Tax: " + tax.toFixed(2) + " THB | Net Income: " + net.toFixed(2) + " THB";
}