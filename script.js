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


if (savedFontsize) {
    fontsize.value = savedFontsize;

    document.documentElement.style.setProperty(
        "--fontsize",
        savedFontsize + "px"
    );
}


if (savedFontColor) {
    fontcolor.value = savedFontColor;

    document.documentElement.style.setProperty(
        "--fontcolor",
        savedFontColor
    );
}

form.addEventListener("submit")


form.addEventListener("submit