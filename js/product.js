document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    const productPage = document.querySelector(".productPage");



    fetch(`https://kea-alt-del.dk/t7/api/products/${id}`)
        .then(res => {
            if (!res.ok) throw new Error("Fejl ved hentning af produkt");
            return res.json();
        })
        .then(product => {
            if (!product || !product.id) {
                productPage.innerHTML = "<p>Produkt ikke fundet.</p>";
                return;
            }

            console.log("Produkt data:", product);

            productPage.innerHTML = `
                <div class="productDetails">
                    <img src="https://kea-alt-del.dk/t7/images/webp/640/${product.id}.webp"
                         alt="${product.productdisplayname}" class="productImage">
                    <div class="productInfo">
                        <h1>${product.productdisplayname}</h1>
                        <p class="brand">${product.brandname} | ${product.articletype}</p>
                        <p class="price">DKK ${product.price}</p>
                        <form action="#" method="post" class="productForm">
                            <label for="size">Choose size</label>
                            <select id="size" name="size">
                                <option value="S">S</option>
                                <option value="M">M</option>
                                <option value="L">L</option>
                                <option value="XL">XL</option>
                            </select>
                            <button type="submit" class="btn addToCart">Add to basket</button>
                        </form>
                        <div class="productInfoText">
                            <h2>Product Information</h2>
                            <p><strong>Modelname:</strong> ${product.productdisplayname}</p>
                            <p><strong>Color:</strong> ${product.basecolour}</p>
                            <p><strong>EANnumber:</strong> ${product.id}</p>
                        </div>
                    </div>
                </div>
                <section class="productDescription">
                    <h2>Product Description</h2>
                    <p>${product.description}</p>
                </section>`;
        })
        .catch(err => {
            console.error(err);
            productPage.innerHTML = "<p>Der skete en fejl under hentning af produktet.</p>";
        });
});