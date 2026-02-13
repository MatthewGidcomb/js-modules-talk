import transform from "transform";

document.getElementById("form").addEventListener("submit", function (event) {
    event.preventDefault();
    const input = event.target.elements["input"].value;
    const trans = event.target.elements["transform"].value;
    transform(input, trans).then(output => {
        event.target.elements["output"].value = output;
    });
});
