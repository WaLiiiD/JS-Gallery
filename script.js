function upDate(previewPic) {
	console.log("upDate triggered");
	console.log("alt:", previewPic.alt);
	console.log("src:", previewPic.src);

	const imageDiv = document.getElementById("image");
	imageDiv.textContent = previewPic.alt;
	imageDiv.style.backgroundImage = `url('${previewPic.src}')`;
}

function unDo() {
	const imageDiv = document.getElementById("image");
	imageDiv.style.backgroundImage = "url('')";
	imageDiv.textContent = "Hover over an image below to display here.";
}

function addTabFocus() {
	console.log("addTabFocus triggered on page load");

	const previewImages = document.getElementsByClassName("preview");
	for (let i = 0; i < previewImages.length; i++) {
		previewImages[i].setAttribute("tabindex", "0");
	}
}