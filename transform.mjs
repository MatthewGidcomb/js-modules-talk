import camelCase from "./node_modules/lodash-es/camelCase.js";
import kebabCase from "./node_modules/lodash-es/kebabCase.js";
import snakeCase from "./node_modules/lodash-es/snakeCase.js";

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
            output = camelCase(output);
            break;
        case "kebabcase":
            output = kebabCase(output);
            break;
        case "snakecase":
            output = snakeCase(output);
            break;
    }
    return output;
}
