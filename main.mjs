document.getElementById("form").addEventListener("submit", function (event) {
    event.preventDefault();
    const input = event.target.elements["input"].value;
    const trans = event.target.elements["transform"].value;
    import("transform").then(({ default: transform }) => {
        event.target.elements["output"].value = transform(input, trans);
    });
});
