(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();


    // Fixed Navbar
    $('.fixed-top').css('top', $('.top-bar').height());
    $(window).scroll(function () {
        if ($(this).scrollTop()) {
            $('.fixed-top').addClass('bg-dark').css('top', 0);
        } else {
            $('.fixed-top').removeClass('bg-dark').css('top', $('.top-bar').height());
        }
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Header carousel
    $(".header-carousel").owlCarousel({
        autoplay: false,
        smartSpeed: 1500,
        loop: true,
        nav: true,
        dots: false,
        items: 1,
        navText : [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ]
    });


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: false,
        smartSpeed: 1000,
        margin: 25,
        loop: true,
        center: true,
        dots: false,
        nav: true,
        navText : [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ],
        responsive: {
            0:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:3
            }
        }
    });

    
})(jQuery);



// Floating WhatsApp button (shows on every page that loads main.js)
(function () {
    var a = document.createElement("a");
    a.href = "https://api.whatsapp.com/send?phone=254712244969&text=" + encodeURIComponent("Hello, I'd like to place an order.");
    a.target = "_blank";
    a.rel = "noopener";
    a.setAttribute("aria-label", "Order on WhatsApp");
    a.innerHTML = '<i class="fab fa-whatsapp" aria-hidden="true"></i>';
    a.style.cssText = "position:fixed;left:20px;bottom:20px;width:56px;height:56px;border-radius:50%;" +
        "background:#25D366;color:#fff;font-size:32px;display:flex;align-items:center;justify-content:center;" +
        "box-shadow:0 4px 12px rgba(0,0,0,.3);z-index:999;";
    document.body.appendChild(a);
})();


// Customer cake gallery: shows img/Gallery/1.jpg to 30.jpg on the homepage
(function () {
    var before = document.getElementById("how-to-order");
    if (!before) return;

    var section = document.createElement("div");
    section.className = "container-xxl py-5";
    section.id = "gallery";
    section.style.display = "none"; // stays hidden until a photo loads
    section.innerHTML = '<div class="container"><div class="text-center mb-5">' +
        '<p class="text-primary text-uppercase mb-2">// Our Work</p><h1>Cakes We Have Made</h1>' +
        '</div><div class="row g-4"></div></div>';
    before.parentNode.insertBefore(section, before);
    var row = section.querySelector(".row");

    for (var i = 1; i <= 30; i++) {
        (function (n) {
            var col = document.createElement("div");
            col.className = "col-6 col-md-4 col-lg-3";
            col.style.order = n;
            var img = new Image();
            img.alt = "Cake made by Alumni Bakers";
            img.className = "rounded w-100";
            img.style.cssText = "aspect-ratio:1/1;object-fit:cover;";
            img.onload = function () {
                col.appendChild(img);
                row.appendChild(col);
                section.style.display = "";
            };
            img.src = "img/Gallery/" + n + ".jpg";
        })(i);
    }
})();
