let container = document.querySelector(".container");
let rating = document.querySelectorAll('.rating');
let state = document.querySelector('.state');
let submitBtn = document.getElementById("submit");
let stateText = document.querySelector('.text-p');
let selectedRating = null

rating.forEach(function (button) {
    button.addEventListener("click", function () {
        rating.forEach(function (btn) {
            btn.classList.remove('selected')

        })
        button.classList.add('selected')
        selectedRating = button.textContent;
    })
})

submitBtn.addEventListener("click", function () {
    if (selectedRating === null) {
        alert("Please select a rating first!")
        return
    }
    container.style.display = "none"
    state.style.display = "flex";
    stateText.textContent = `You selected ${selectedRating} out of 5`;
    stateText.style.color = "var(--orange)";
    stateText.textContent = `You selected ${selectedRating} out of 5`;
});
