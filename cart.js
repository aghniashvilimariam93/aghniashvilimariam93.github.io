axios.get("https://restaurant.stepprojects.ge/api/Baskets/GetAll").then(function (response) {
    var basketTable = document.getElementById("basket");

    response.data.forEach(function (item, index) {
        let itemQty = item.quantity;

        var tr = document.createElement("tr");

        var tdProduct = document.createElement("td");
        var deleteBtn = document.createElement("button");
        deleteBtn.textContent = "x";
        deleteBtn.className = "btn btn-emphasis-color btn-sm me-2";
        deleteBtn.onclick = function () {
            axios.delete("https://restaurant.stepprojects.ge/api/Baskets/DeleteProduct/" + item.product.id).then(() => location.reload());
        };
        tdProduct.appendChild(deleteBtn);

        var img = document.createElement("img")
        img.src = item.product.image
        img.style.width = "100px"
        img.style.height = "auto"
        tdProduct.appendChild(img)

        tdProduct.append(item.product.name);

        var tdQty = document.createElement("td");
        var span = document.createElement("span");
        span.textContent = " " + itemQty + " ";

        var increase = document.createElement("button");
        increase.className = "btn btn-sm btn-light border plus-minus1";
        increase.textContent = "+";
        increase.onclick = function () {
            itemQty++;
            updateBasket(item.product.id, itemQty, item.product.price, span, tdTotal);
        };

        var decrease = document.createElement("button");
        decrease.className = "btn btn-sm btn-light border plus-minus1";
        decrease.textContent = "-";
        decrease.onclick = function () {
            if (itemQty > 1) {
                itemQty--;
                updateBasket(item.product.id, itemQty, item.product.price, span, tdTotal);
            }
        };

        tdQty.appendChild(decrease);
        tdQty.appendChild(span);
        tdQty.appendChild(increase);

        var tdPrice = document.createElement("td");
        tdPrice.className = "classFORprice";
        tdPrice.textContent = "$" + item.product.price;

        var tdTotal = document.createElement("td");
        tdTotal.className = "fw-bold";
        tdTotal.textContent = "$" + (itemQty * item.product.price);

        tr.appendChild(tdProduct);
        tr.appendChild(tdQty);
        tr.appendChild(tdPrice);
        tr.appendChild(tdTotal);

        basketTable.appendChild(tr);
    });
    finalprice();
});

function updateBasket(productId, newQty, price, spanTag, totalTag) {
    axios.put("https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket", {
        "quantity": newQty,
        "price": price,
        "productId": productId
    }).then(function () {
        spanTag.textContent = " " + newQty + " ";
        totalTag.textContent = "$" + (newQty * price);
        finalprice();
    }).catch(function(err){
        console.error(err);
    })
}

function finalprice() {
    let total = 0;

    document.querySelectorAll("#basket tr").forEach(function (row) {
        const totalCell = row.querySelector("td:last-child");
        if (totalCell) {
            const value = parseFloat(totalCell.textContent.replace("$", "").trim());
            if (!isNaN(value)) total += value;
        }
    });

    document.getElementById("final-total").textContent = "$" + total.toFixed(2);
}

function proceedToCheckout() {
    alert("Proceeding to checkout! Total: " + document.getElementById("final-total").textContent);
}

        