let packages =
JSON.parse(localStorage.getItem("packages")) || [];

const editId =
Number(localStorage.getItem("editPackageId"));

const pkg =
packages.find(p => p.id === editId);

if(pkg){

document.getElementById("packageName").value =
pkg.name;

document.getElementById("destination").value =
pkg.destination;

document.getElementById("duration").value =
pkg.duration;

document.getElementById("price").value =
pkg.price;

document.getElementById("image").value =
pkg.image;

document.getElementById("description").value =
pkg.description || "";

document.getElementById("status").value =
pkg.status;

}
document.getElementById("editPackageForm")

.addEventListener("submit",function(e){

e.preventDefault();

pkg.name =
document.getElementById("packageName").value;

pkg.destination =
document.getElementById("destination").value;

pkg.duration =
document.getElementById("duration").value;

pkg.price =
Number(document.getElementById("price").value);

pkg.image =
document.getElementById("image").value;

pkg.description =
document.getElementById("description").value;

pkg.status =
document.getElementById("status").value;

localStorage.setItem(
"packages",
JSON.stringify(packages)
);

alert("Package Updated Successfully!");

window.location.href="packages.html";

});