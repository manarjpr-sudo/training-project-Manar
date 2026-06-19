const cartCount = document.getElementById("cartCount");
const cartAddBtn = document.querySelectorAll(".cartAddBtn");

let count = 0;

cartAddBtn.forEach(function(btn){
    btn.addEventListener("click", function(){
    count++;
    cartCount.textContent = count;
    });
});

const cartResetBtn = document.getElementById("cartResetBtn");
cartResetBtn.addEventListener("click", function(){
    count = 0;
    cartCount.textContent = count;
});