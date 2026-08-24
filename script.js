//your JS code here. If required.
const form = document.querySelector("form");
const fontsize = document.getElementById("fontsize");
const fontcolor = document.getElementById("fontcolor");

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

if (saveFontsize) {
	fontsize.value = parseInt(savedFontsize);
	document.documentElement.style.setproperty(
		"--fontsize",
		savedFondsize + "px"
	);
}

if (savedFontColor) {
    fontColor.value = savedFontColor;
    document.documentElement.style.setProperty(
        "--fontcolor",
        savedFontColor
    );
}



form.addEventListener("submit", function (event) {
    event.preventDefault();

   
    
    document.cookie = `fontsize=${fontsize.value}; path=/`;
    document.cookie = `fontcolor=${fontcolor.value}; path=/`;

    
    document.documentElement.style.setProperty(
        "--fontsize",
        fontsize.value + "px"
    );

	document.documentElement.style.setproperty(
		"--fontcolor",
		fontcolor.value
	);
});
	
