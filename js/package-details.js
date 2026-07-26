const packages = {

    bali:{

        title:"Bali Escape",

        location:"Bali, Indonesia",

        price:"₹24,999",

        duration:"5 Days / 4 Nights",

        image:"images/packages/bali.jpg",

        description:
        "Enjoy beautiful beaches, temples, waterfalls and unforgettable sunsets in Bali."

    },

    switzerland:{

        title:"Switzerland Adventure",

        location:"Switzerland",

        price:"₹79,999",

        duration:"7 Days / 6 Nights",

        image:"images/packages/switzerland.jpg",

        description:
        "Explore snowy mountains, lakes and scenic train journeys."

    },

    dubai:{

        title:"Dubai Luxury Tour",

        location:"Dubai, UAE",

        price:"₹39,999",

        duration:"4 Days / 3 Nights",

        image:"images/packages/dubai.jpg",

        description:
        "Experience skyscrapers, desert safari, luxury shopping and modern attractions."

    }

};
const params = new URLSearchParams(window.location.search);

const packageId = params.get("package");

const selectedPackage = packages[packageId];

if(selectedPackage){

    document.querySelector(".details-right h1").textContent =
        selectedPackage.title;

    document.querySelector(".location").textContent =
        "📍 " + selectedPackage.location;

    document.querySelector(".price").textContent =
        selectedPackage.price;

    document.querySelector(".details-left img").src =
        selectedPackage.image;

    document.querySelector(".details-right p").textContent =
        selectedPackage.description;

}
const bookBtn = document.getElementById("bookNowBtn");

if (selectedPackage) {

    bookBtn.href =
        `booking.html?package=${packageId}`;

}