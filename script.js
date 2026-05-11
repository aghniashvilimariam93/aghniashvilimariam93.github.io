var currentCategoryId = null;

function displayDishes(dishArray) {
    var row = document.getElementById("products-row");

    row.innerHTML = "";

    dishArray.forEach(function (dish) {
        var col = document.createElement("div")
        col.className = "col-md-3 col-12";

        var card = document.createElement("div")
        card.className = "card";

        var img = document.createElement("img")
        img.src = dish.image;
        img.className = "w-100 dish-img";

        var cardBody = document.createElement("div")
        cardBody.className = "card-body";

        var title = document.createElement("h5")
        title.textContent = dish.name;

        var price = document.createElement("p")
        price.textContent = "$" + dish.price;

        var nuts = document.createElement("p")

        if (dish.nuts == true) {
            nuts.innerHTML = `<span style="height: 10px; width: 10px; background-color: #e31e24; border-radius: 50%; display: inline-block; margin-right: 5px;"></span> Nuts`
        } else {
            nuts.innerHTML = `<span style="height: 10px; width: 10px; background-color: #ccc; border-radius: 50%; display: inline-block; margin-right: 5px;"></span> Nuts`
        }

        var vegeterian = document.createElement("p")

        if (dish.vegeterian == true) {
            vegeterian.innerHTML = `<span style="height: 10px; width: 10px; background-color: #e31e24; border-radius: 50%; display: inline-block; margin-right: 5px;"></span> Vegeterian`
        } else {
            vegeterian.innerHTML = `<span style="height: 10px; width: 10px; background-color: #ccc; border-radius: 50%; display: inline-block; margin-right: 5px;"></span> Vegeterian`
        }

        var spiciness = document.createElement("p")
        spiciness.textContent = "Spiciness: " + dish.spiciness;

        var cart = document.createElement("button")
        cart.className = "btn btn-danger w-100 mt-2"
        cart.innerHTML = "Add To Cart";

        cart.onclick = function () {
            addToCart(dish.id, dish.price);
        }

        row.appendChild(col);
        col.appendChild(card);
        card.appendChild(img);
        cardBody.appendChild(title);
        cardBody.appendChild(spiciness)
        cardBody.appendChild(nuts);
        cardBody.appendChild(vegeterian)
        cardBody.appendChild(price);
        cardBody.appendChild(cart);
        card.appendChild(cardBody);
    });
}

document.getElementById("spiceInput").oninput = function () {
    var val = document.getElementById("spiceInput").value;
    document.getElementById("spiceinessVal").innerHTML = val
}

function applyFilter() {
    var spiceValue = document.getElementById("spiceInput").value;
    var nuts = document.getElementById("nutsCheck").checked;
    var vegChecked = document.getElementById("vegCheck").checked;

    var params = new URLSearchParams();

    if (currentCategoryId) params.append("categoryId", currentCategoryId);
    if (spiceValue > 0) params.append("spiciness", spiceValue);
    if (nuts) params.append("nuts", nuts);
    if (vegChecked) params.append("vegeterian", vegChecked);

    var apiUrl = "https://restaurant.stepprojects.ge/api/Products/GetFiltered?" + params.toString();

    axios.get(apiUrl).then(function (response) {
        displayDishes(response.data);
    }).catch(function (error) {
        console.error(error);
    });
}

function setActiveButton(btn) {
    var buttons = document.getElementsByClassName("button");

    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("active");
    }
    btn.classList.add("active");
}

function addToCart(dishId, dishPrice) {
    axios.get("https://restaurant.stepprojects.ge/api/Baskets/GetAll").then(function (response) {
        var existingItem = response.data.find(function (item){
            return item.product.id == dishId;
        })

        if (existingItem) {
            var updateData = {
                "quantity": existingItem.quantity + 1,
                "price": dishPrice,
                "productId": dishId 
            }
            axios.put("https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket", updateData).then(function (response) {
    
            }).catch(function(err){
                console.error(err);
                alert("Something went wrong!")
            })

        }else{
            var newData = {
                "quantity": 1,
                "price": dishPrice,
                "productId": dishId
            }
            axios.post("https://restaurant.stepprojects.ge/api/Baskets/AddToBasket", newData).then(function (response) {
            }).catch(function (error) {
                console.error(error);
                alert("Something went wrong!")
            })
        }
        
    })
    
    
}

function filterCat(categoryId, btn) {
    setActiveButton(btn);
    currentCategoryId = categoryId;
    applyFilter();
}

function loadAllDishes() {
    currentCategoryId = null;

    document.getElementById("spiceInput").value = 0;
    document.getElementById("spiceinessVal").innerHTML = "Not Chosen";
    document.getElementById("nutsCheck").checked = false;
    document.getElementById("vegCheck").checked = false;

    var allBtn = document.querySelector("#category-btns .button");
    setActiveButton(allBtn);

    axios.get("https://restaurant.stepprojects.ge/api/Products/GetAll").then(function (response) {
        displayDishes(response.data);
    }).catch(function (error) {
        console.error(error);
    });
}

loadAllDishes()
