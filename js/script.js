/* COLORS - VALG AF PRODUKTFARVE */

const colorOptions = document.querySelectorAll(".color-option");

colorOptions.forEach(function(option) {

    option.addEventListener("click", function() {

        document.querySelector(".selected").classList.remove("selected");

        option.classList.add("selected");
        option.appendChild(document.querySelector(".selected-label"));
        const colorName = option.querySelector("p").textContent;

    document.querySelector("#selected-color").textContent = "Selected color: " + colorName;
    });

});

/* MOOD - VALG AF LYSSTEMNING */

const moodOptions = document.querySelectorAll(".mood-option");

moodOptions.forEach(function(option) {

    option.addEventListener("click", function() {

        document.querySelector(".mood-selected").classList.remove("mood-selected");

        option.classList.add("mood-selected");

        option.appendChild(document.querySelector(".mood-selected-label"));
        const moodName = option.querySelector("p").textContent.toLowerCase();

document.querySelector(".mood-product").src = "img/speaker-" + moodName + ".png";

    });

});