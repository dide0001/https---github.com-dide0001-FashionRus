document.addEventListener("DOMContentLoaded", () => {
    let currentDataSet = [];

    function showSorted(event){
        const direction = event.target.dataset.direction;
        if(direction=="lohi"){
            currentDataSet.sort((a, b) => a.price - b.price);
        } else if(direction=="hilo"){
            currentDataSet.sort((a, b) => b.price - a.price);
        }
        showProducts(currentDataSet); 
    }
  
    const mainEl = document.querySelector("main");
    let productGrid = mainEl.querySelector(".productGrid");
    if (!productGrid) {
        productGrid = document.createElement("section");
        productGrid.className = "productGrid";
        mainEl.appendChild(productGrid);
    }

    const params = new URLSearchParams(window.location.search);
    const category = params.get("category");
    const gender = params.get("gender");

    let apiUrl = "https://kea-alt-del.dk/t7/api/products?limit=400";
    if (category) apiUrl += "&category=" + encodeURIComponent(category);
    if (gender) apiUrl += "&gender=" + encodeURIComponent(gender);

    function showProducts(products) {
        productGrid.innerHTML = "";
        products.forEach(product => {
            const price = Number(product.price) || 0;
            const discount = Number(product.discount) || 0;
            const soldOut = (product.stock === 0 || product.soldout === 1);

            const article = document.createElement("article");
            article.className = "product";
            if (discount > 0) article.classList.add("onSale");
            if (soldOut) article.classList.add("soldOut");

            article.innerHTML = `
                <div class="imgWrapper">
                    <a href="product.html?id=${product.id}">
                        <img src="https://kea-alt-del.dk/t7/images/webp/640/${product.id}.webp" alt="${product.productdisplayname}">
                        ${discount > 0 ? `<div class="discounted">- ${discount}%</div>` : ""}
                        ${soldOut ? `<div class="soldout">SOLD OUT</div>` : ""}
                    </a>
                </div>
                <h3>${product.productdisplayname}</h3>
                <p class="subtle">${product.articletype}${product.brandname ? " | " + product.brandname : ""}</p>
                <p class="price">
                    ${discount > 0 ? `Prev. DKK ${Math.round(price / (1 - discount / 100))}<br>Now DKK ${price}` : `DKK ${price}`}
                </p>
                <a href="product.html?id=${product.id}" class="btn">Read more</a>
            `;
            productGrid.appendChild(article);
        });
    }

    const genderFilter = document.createElement("section");
    genderFilter.className = "gender-filter";
    const genders = ["Men", "Women", "Unisex"];
    let html = "<div class='gender-links'>";
    genders.forEach(g => {
        html += `<a href="productlist.html?${category ? "category=" + category + "&" : ""}gender=${g}">${g}</a>`;
    });
    html += `</div>
        <div id="sorting" class="sorting">
            <button data-direction="lohi">Price low to high</button>
            <button data-direction="hilo">Price high to low</button>
        </div>
        <h1 class='category-label'>${category || "All Products"}</h1>`;
    genderFilter.innerHTML = html;
    mainEl.insertBefore(genderFilter, productGrid);
    
    mainEl.querySelectorAll(".gender-links a").forEach(link => {
        link.classList.toggle("active", link.textContent === gender);
    });

    const currentSort = params.get("sort") || "lohi"; // 
mainEl.querySelectorAll("#sorting button").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.direction === currentSort);
    btn.addEventListener("click", (e) => {
        mainEl.querySelectorAll("#sorting button").forEach(b => b.classList.remove("active"));
        e.target.classList.add("active");
        showSorted (e);
    });
});

    fetch(apiUrl)
        .then(res => res.json())
        .then(products => {
            currentDataSet = products;
            showProducts(currentDataSet);
        });
});