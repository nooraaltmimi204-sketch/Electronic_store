fetch('products.json')
.then(response => response.json())
.then(data => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const swiper_items_sale = document.getElementById("swiper_items_sale");
    const swiper_electronics = document.getElementById("swiper_electronics");
    const swiper_appliances = document.getElementById("swiper_Appliances");
    const swiper_Mobiles = document.getElementById("swiper_Mobiles");
    data.forEach(product => {
       if(product.old_price)
        {
            const IsInCart = cart.some(cartItem => cartItem === product.id);
            const percent_disc = Math.floor((product.old_price - product.price)/product.old_price*100);
           swiper_items_sale.innerHTML += `
           
           
            <div class="swiper-slide product">
                    <span class="sale-present">%${percent_disc}</span>
                    <div class="img-product">
                        <a href="#"><img src="${product.img}" alt=""></a>
                    </div>
                    <div class="stars">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                    </div>
                    <p class="name_product"><a href="#">${product.name}</a></p>
                        <div class="price">
                            <p><span>$${product.price}</span></p>
                            <p class="old_price">$${product.old_price}</p>
                        </div>
                        <div class="icons">
                            <span class="btn_add_cart ${IsInCart ? 'active':''}" data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i>${IsInCart ? 'Item in cart':'add to cart'}
                            </span>
                            <span class="icon_product">
                                <i class="fa-regular fa-heart"></i>
                            </span>
                        </div>
                </div>
           
           
           ` 
        } 


    });

    data.forEach(product => {
      if(product.catetory=="electronics") 
      {  const IsInCart = cart.some(cartItem => cartItem === product.id);
         const old_price_Paragraph = product.old_price ?`  <p class="old_price">$${product.old_price}</p>` : "";
          const percent_disc_div = product.old_price ?` <span class="sale-present">%${Math.floor((product.old_price - product.price)/product.old_price * 100)}</span>` : " ";
         swiper_electronics.innerHTML += `
           
           
            <div class="swiper-slide product">
                     ${percent_disc_div}
                    <div class="img-product">
                        <a href="#"><img src="${product.img}" alt=""></a>
                    </div>
                    <div class="stars">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                    </div>
                    <p class="name_product"><a href="#">${product.name}</a></p>
                        <div class="price">
                            <p><span>$${product.price}</span></p>
                            ${product.old_price_Paragraph}
                        </div>
                        <div class="icons">
                            <span class="btn_add_cart ${IsInCart ? 'active':''}" data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i>${IsInCart ? "Item in cart":"add to cart"}
                            </span>
                            <span class="icon_product">
                                <i class="fa-regular fa-heart"></i>
                            </span>
                        </div>
                </div>
           
           
           ` 
      }
       
    })

     data.forEach(product => {
      if(product.catetory=="appliances") 
      { const IsInCart = cart.some(cartItem => cartItem === product.id);
         const old_price_Paragraph = product.old_price ? `  <p class="old_price">$${product.old_price}</p>` : "";
          const percent_disc_div = product.old_price ?` <span class="sale-present">%${Math.floor((product.old_price - product.price)/product.old_price * 100)}</span>` : " ";
         swiper_appliances.innerHTML += `
           
           
            <div class="swiper-slide product">
                    ${percent_disc_div}
                    <div class="img-product">
                        <a href="#"><img src="${product.img}" alt=""></a>
                    </div>
                    <div class="stars">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                    </div>
                    <p class="name_product"><a href="#">${product.name}</a></p>
                        <div class="price">
                            <p><span>$${product.price}</span></p>
                            ${product.old_price_Paragraph}
                        </div>
                        <div class="icons">
                           <span class="btn_add_cart ${IsInCart ? 'active':''}" data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i>${IsInCart ? "Item in cart":"add to cart"}
                            </span>
                            <span class="icon_product">
                                <i class="fa-regular fa-heart"></i>
                            </span>
                        </div>
                </div>
           
           
           ` 
      }
       
    })

    data.forEach(product => {
      if(product.catetory=="mobiles") 
      {  const IsInCart = cart.some(cartItem => cartItem === product.id);
         const old_price_Paragraph = product.old_price ? `  <p class="old_price">$${product.old_price}</p>` : "";
          const percent_disc_div = product.old_price ?` <span class="sale-present">%${Math.floor((product.old_price - product.price)/product.old_price * 100)}</span>` : " ";
         swiper_Mobiles.innerHTML += `
           
           
            <div class="swiper-slide product">
                    ${percent_disc_div}
                    <div class="img-product">
                        <a href="#"><img src="${product.img}" alt=""></a>
                    </div>
                    <div class="stars">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                    </div>
                    <p class="name_product"><a href="#">${product.name}</a></p>
                        <div class="price">
                            <p><span>$${product.price}</span></p>
                            ${product.old_price_Paragraph}
                        </div>
                        <div class="icons">
                          <span class="btn_add_cart ${IsInCart ? 'active':''}" data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i>${IsInCart ? "Item in cart":"add to cart"}
                            </span>
                            <span class="icon_product">
                                <i class="fa-regular fa-heart"></i>
                            </span>
                        </div>
                </div>
           
           
           ` 
      }
       
    })

    })


