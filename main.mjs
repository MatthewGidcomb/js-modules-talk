import transform from "transform";
import stylesheet from "./style.css" with { type: "css" };
document.adoptedStyleSheets = [stylesheet];

document.getElementById("form").addEventListener("submit", function (event) {
    event.preventDefault();
    const input = event.target.elements["input"].value;
    const trans = event.target.elements["transform"].value;
    transform(input, trans).then(output => {
        event.target.elements["output"].value = output;
    });
});
