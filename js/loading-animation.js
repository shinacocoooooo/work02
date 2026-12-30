// JavaScript Document
const loadingImg = document.querySelector("#loading");
window.addEventListener("load", () => {
	loadingImg.animate(
		{
			opacity: [1, 0],
			visibility: 'hidden'
		},
		{
			duration: 2000,
			delay: 1200,
			easing: 'ease',
			fill: 'forwards'
		}
	);
});