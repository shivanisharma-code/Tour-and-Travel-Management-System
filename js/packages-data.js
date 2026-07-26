const defaultPackages = [
    {
        id: 1,
        name: "Bali Escape",
        destination: "Indonesia",
        duration: "5 Days",
        price: 24999,
        image: "../images/packages/bali.jpg",
        status: "Active"
    },
    {
        id: 2,
        name: "Switzerland Adventure",
        destination: "Switzerland",
        duration: "7 Days",
        price: 79999,
        image: "../images/packages/switzerland.jpg",
        status: "Active"
    },
    {
        id: 3,
        name: "Dubai Luxury Tour",
        destination: "UAE",
        duration: "4 Days",
        price: 39999,
        image: "../images/packages/dubai.jpg",
        status: "Active"
    }
];

// Only create the data once
if (!localStorage.getItem("packages")) {
    localStorage.setItem(
        "packages",
        JSON.stringify(defaultPackages)
    );
}