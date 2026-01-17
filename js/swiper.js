var swiper = new Swiper(".slid-swp", {
      pagination: {
        el: ".swiper-pagination",
        dynamicBullests: true,
        clickable: true
      },
      autoplay:{
        delay:2500, /*one second*/
      }
      ,loop: true
    });

    /* swiper slide products*/

    var swiper = new Swiper(".slide_product",{
        slidesPerView: 5,
        spaceBetween:20,
        autoplay:{
        delay:2500, /*one second*/
      },
       navigation: {
            nextEl:".swiper-button-next",
            prevEl: ".swiper-button-prev"
      }
      ,loop: true,
      breakpoints:{
        1200:{  //more than 1200 will apply these attributes
          slidesPerView: 5,
          spaceBetween: 20
        },
        1000:{  //more than 1000 will apply these attributes
          slidesPerView: 4,
          spaceBetween: 20
        },
        700:{  //more than 700 will apply these attributes
          slidesPerView: 3,
          spaceBetween: 15
        }
        , 0:{
          slidesPerView: 2,
          spaceBetween: 10
        }
      }
    });