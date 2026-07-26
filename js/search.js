const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        const cards = document.querySelectorAll(".package-card");

        cards.forEach(card => {

            const name = card.dataset.name.toLowerCase();

            const destination = card.dataset.destination.toLowerCase();

            if (
                name.includes(value) ||
                destination.includes(value)
            ) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

}