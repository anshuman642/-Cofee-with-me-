let total = 0;
const goal = 500;

function donate(amount){

total += amount;

const percent = (total / goal) * 100;

document.getElementById("progress-bar").style.width =
Math.min(percent,100) + "%";

document.getElementById("amount").innerText =
`$${total} / $${goal}`;

createToast(amount);
}

function createToast(amount){

const toast = document.createElement("div");

toast.innerText =
`🎉 Thanks for supporting $${amount}!`;

toast.style.position = "fixed";
toast.style.top = "20px";
toast.style.right = "20px";
toast.style.background = "#22c55e";
toast.style.padding = "15px";
toast.style.borderRadius = "10px";

document.body.appendChild(toast);

setTimeout(()=>{
toast.remove();
},3000);
}