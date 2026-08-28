const nextBtn = document.getElementById("nextBtn");

const pageOne = document.getElementById("pageOne");

const pageTwo = document.getElementById("pageTwo");


nextBtn.addEventListener("click", function () {

    console.log("Next button clicked!");

    pageOne.style.opacity = "0";

    setTimeout(function () {

        pageOne.style.visibility = "hidden";
        pageOne.style.pointerEvents = "none";

        pageTwo.classList.add("active");

    }, 800);

});