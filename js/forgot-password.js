document.getElementById("forgotForm").addEventListener("submit", function(e){

    e.preventDefault();

    const email = document.getElementById("resetEmail").value;

    alert(`Password reset link has been sent to ${email}`);

    window.location.href = "login.html";

});