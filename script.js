//your JS code here. If required.
const fontsize = document.getElementById("fontsize");
const fontcolor = document.getElementById("fontcolor");
const form = document.querySelector("form");

function getCookie(name) {
	const cookies = document.cookie.split(";");

	for (let cookie of cookies) {
		cookie = cookie.trim();

		if (cookie.startsWith(name + "=")) {
			return cookie.substring(name.length + 1);
		}
	}

	return null;
}

const savedFontsize = getCookie("fontsize");
const savedFontColor = getCookie("fontcolor");

if (saveFontsize !== null && !isNaN(Number(savedFontsize))) {
	fontsize.value = savedFontsize;
	
	document.documentElement.style.setProperty(
		"--fontsize",
		Number(savedFontsize) + "px"
	);
}

if (savedFontColor !== null && /^#[0-9A-Fa-f]{6}$/.test(savedFontColor)) {
    fontColor.value = savedFontColor;
	
    document.documentElement.style.setProperty(
        "--fontcolor",
        savedFontColor
    );
}



form.addEventListener("submit", function (event) {
    event.preventDefault();

	const size = Number(fontsize.value);
	const color = fontcolor.value;

	if (size >= 8 && size <= 72 && !isNaN(size)) {
		document.cookie = "fontsize=" + size + "; path=/";

		
        document.documentElement.style.setProperty(
           "--fontsize",
           fontsize.value + "px"
        );
	}

	if (/^#[0-9A-Fa-f]{6}$/.test(color)) {
		document.cookie = "fontcolor=" + color + "; path=/";
	
	    document.documentElement.style.setproperty(
		     "--fontcolor",
		     fontcolor.value
	    );
     }
});
	
