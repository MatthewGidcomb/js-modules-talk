import camelCase from "lodash/camelCase";
import kebabCase from "lodash/kebabCase";
import snakeCase from "lodash/snakeCase";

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
