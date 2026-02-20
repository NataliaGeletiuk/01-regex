// a)Credit card number (8-16 digits)

const validateCard = text => {
    const pattern = /^[0-9]{8,16}$/;
    return pattern.test(text);
}
// b) Date (Format: DD.MM.YYYY)
const validateDateDD = text => {
    const pattern = /^\d{1,2}\.\d{1,2}\.\d{4}$/;
    return pattern.test(text);
}

// c) Date (Format: YYYY-MM-DD)
const validateDateYY = text => {
    const pattern = /^\d{4}-\d{1,2}-\d{1,2}$/;
    return pattern.test(text);
}
// d) Phone Number (Format: +99(99)9999-9999)
const validatePhoneNumber = text => {
    const pattern = /^\+\d{2}\(\d{2}\)\d{4}-\d{4}$/;
    return pattern.test(text);
}
// e) Number less and equals 255 (positive)
const validateNumber = text => {
    const pattern = /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;
    return pattern.test(text);
}

export {validateCard, validateDateDD, validateDateYY, validatePhoneNumber, validateNumber};