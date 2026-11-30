/* COLORS - VALG AF PRODUKTFARVE */

const colorOptions = document.querySelectorAll(".color-option");

colorOptions.forEach(function(option) {

    option.addEventListener("click", function() {

        document.querySelector(".selected").classList.remove("selected");

        option.classList.add("selected");

    });

});