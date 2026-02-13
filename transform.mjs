export default async function transform(input, transform) {
    let output = input;
    switch(transform) {
        case "uppercase":
            output = output.toUpperCase();
            break;
        case "lowercase":
            output = output.toLowerCase();
            break;
        case "camelcase":
            /* falls through */
        case "kebabcase":
            /* falls through */
        case "snakecase":
            const { default: lodashTransform } = await import(`lodash/${transform.replace("case", "Case")}`)
            output = lodashTransform(output);
            break;
    }
    return output;
}
