const format = function (...args) {
    return args[0].replace(/\{(\d+)\}/g, function (...inargs) {
        return args[1 + parseInt(inargs[1], 10)];
    });
}

const padding = function (input, padding, length) {
    var string = String(input);
    while (string.length < length) {
        string = padding + string;
    }
    return string;
}

module.exports = {
    format,
    padding
}