// #section-faq menu-icon
const btnBoxs = document.querySelectorAll(".faq__btn");
btnBoxs.forEach((btnElement) => {
    btnElement.addEventListener("click", () => {
       btnElement.nextElementSibling.classList.toggle("show");
        btnElement.classList.toggle("show");
    });
});