export default function transform(input, transform) {
    let output = input;
    switch(transform) {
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
    return output;
}
