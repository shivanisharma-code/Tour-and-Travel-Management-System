const form = document.getElementById("packageForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    let packages =
        JSON.parse(localStorage.getItem("packages")) || [];

    const newPackage = {

        id: Date.now(),

        name: document.getElementById("packageName").value,

        destination: document.getElementById("destination").value,

        duration: document.getElementById("duration").value,

        price: Number(document.getElementById("price").value),

        image: document.getElementById("image").value,

        description: document.getElementById("description").value,

        status: document.getElementById("status").value

    };

    packages.push(newPackage);

    localStorage.setItem(
        "packages",
        JSON.stringify(packages)
    );

    alert("Package Added Successfully!");

    window.location.href = "packages.html";

});