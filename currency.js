async function convert(){

let usd = Number(document.getElementById("usd").value);

let res = await fetch("https://api.exchangerate-api.com/v4/latest/USD");
let data = await res.json();

let rate = data.rates.THB;

let thb = usd * rate;

let finalPrice = thb + (thb * 0.03);

document.getElementById("currencyResult").innerText =
"Total Cost: " + finalPrice.toFixed(2) + " THB";

}