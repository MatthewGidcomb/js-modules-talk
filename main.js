document.getElementById("form").addEventListener("submit", function (event) {
    event.preventDefault();
    let output = event.target.elements["input"].value;
    switch(event.target.elements["transform"].value) {
        case "uppercase":
            output = output.toUpperCase();
            break;
        case "lowercase":
            output = output.toLowerCase();
            break;
        case "camelcase":
            output = _.camelCase(output);
            break;
        case "kebabcase":
            output = _.kebabCase(output);
            break;
        case "snakecase":
            output = _.snakeCase(output);
            break;
    }
    event.target.elements["output"].value = output;
});
