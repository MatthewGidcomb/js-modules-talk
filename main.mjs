import transform from "./transform.mjs";

document.getElementById("form").addEventListener("submit", function (event) {
    event.preventDefault();
    const input = event.target.elements["input"].value;
    const trans = event.target.elements["transform"].value;
    event.target.elements["output"].value = transform(input, trans);
});
