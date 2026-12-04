
let count = 0;
let total = 0;

function addToCart(price) {
    count++;
    total += price;

    document.getElementById("count").innerText = count;
    document.getElementById("total").innerText = total;
}

document.getElementById("search").addEventListener("input", function() {
    let value = this.value.toLowerCase();

    document.querySelectorAll(".product").forEach(function(item) {
        item.style.display = item.innerText.toLowerCase().includes(value)
            ? "block" : "none";
    });
});
