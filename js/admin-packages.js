const packageTableBody = document.getElementById("packageTableBody");

let packages = JSON.parse(localStorage.getItem("packages")) || [];

displayPackages();

function displayPackages() {

    packageTableBody.innerHTML = "";

    packages.forEach((pkg, index) => {

        packageTableBody.innerHTML += `

        <tr>

            <td>
                <img src="${pkg.image}" class="table-image">
            </td>

            <td>${pkg.name}</td>

            <td>${pkg.destination}</td>

            <td>${pkg.duration}</td>

            <td>₹${pkg.price.toLocaleString("en-IN")}</td>

            <td>
                <span class="status-active">
                    ${pkg.status}
                </span>
            </td>

            <td>

                <button
                    class="edit-btn"
                    onclick="editPackage(${pkg.id})">

                    Edit

                </button>

                <button
                    class="delete-btn"
                    onclick="deletePackage(${pkg.id})">

                    Delete

                </button>

            </td>

        </tr>

        `;

    });

}
function deletePackage(id) {

    if (!confirm("Are you sure you want to delete this package?")) {

        return;

    }

    packages = packages.filter(pkg => pkg.id !== id);

    localStorage.setItem(
        "packages",
        JSON.stringify(packages)
    );

    displayPackages();

}
function editPackage(id){

    localStorage.setItem("editPackageId", id);

    window.location.href = "edit-package.html";

}