import {validateCard, validateDateDD, validateDateYY, validatePhoneNumber, validateNumber} from './validate'
import {describe, test, expect} from '@jest/globals'

describe('validateCard', () => {
    test ('should return true if card number is valid', () => {
        expect(validateCard('4111111111111111')).toBeTruthy();
        expect(validateCard('12345678')).toBeTruthy();
        expect(validateCard('123456789')).toBeTruthy();
        expect(validateCard('00000000')).toBeTruthy();
    })
    test ('should return false if card number is invalid', () => {
        expect(validateCard('1234567')).toBeFalsy();
        expect(validateCard('123456789015369874')).toBeFalsy();
        expect(validateCard('12345s67890')).toBeFalsy();
        expect(validateCard('12345 6789')).toBeFalsy();
    })
})

describe('validateDateDD', () => {
    test ('should return true if date is valid', () => {
        expect(validateDateDD('12.01.2024')).toBeTruthy();
        expect(validateDateDD('1.3.2024')).toBeTruthy();
        expect(validateDateDD('02.01.2024')).toBeTruthy();
        expect(validateDateDD('32.13.2024')).toBeTruthy(); // The regex will pass because it only checks the format.
    })

    test ('should return false if date is invalid', () => {
        expect(validateDateDD('12.01.20245')).toBeFalsy();
        expect(validateDateDD('12.01.24')).toBeFalsy();
        expect(validateDateDD('2024.01.20')).toBeFalsy();
        expect(validateDateDD('10/12/2013')).toBeFalsy();
        expect(validateDateDD('12-13-2024')).toBeFalsy();
    })
})

describe('validateDateYY', () => {
    test ('should return true if date is valid', () => {
        expect(validateDateYY('2024-12-15')).toBeTruthy();
        expect(validateDateYY('2024-1-5')).toBeTruthy();
        expect(validateDateYY('2024-02-01')).toBeTruthy();
    })
    test ('should return false if date is invalid', () => {
        expect(validateDateYY('2024-12-155')).toBeFalsy();
        expect(validateDateYY('20240-12-15')).toBeFalsy();
        expect(validateDateYY('2024/12/15')).toBeFalsy();
    })
})

describe('validatePhoneNumber', () => {
    test ('should return true if phone number is valid', () => {
        expect(validatePhoneNumber('+48(12)4567-8789')).toBeTruthy();
        expect(validatePhoneNumber('+99(99)0000-0000')).toBeTruthy();
    })
    test('should return false if phone number is invalid', () => {
        expect(validatePhoneNumber('+48(12)4567-878')).toBeFalsy();
        expect(validatePhoneNumber('1234567890')).toBeFalsy();
        expect(validatePhoneNumber('+48(12)4567*8789')).toBeFalsy();
        expect(validatePhoneNumber('+8(12)4567-8787')).toBeFalsy();
        expect(validatePhoneNumber('+48(1)4567-878')).toBeFalsy();
        expect(validatePhoneNumber('+48(12)56sdsd7-8788')).toBeFalsy();
        expect(validatePhoneNumber('+48(1)4567-878')).toBeFalsy();
    })
})

describe('validateNumber', () => {
    test('should return true if number is valid', () => {
        expect(validateNumber('0')).toBeTruthy();
        expect(validateNumber('99')).toBeTruthy();
        expect(validateNumber('9')).toBeTruthy();
        expect(validateNumber('125')).toBeTruthy();
        expect(validateNumber('255')).toBeTruthy();
    })
    test('should return false if number is invalid', () => {
        expect(validateNumber('125a')).toBeFalsy();
        expect(validateNumber('-1')).toBeFalsy();
        expect(validateNumber('256')).toBeFalsy();
    })
})