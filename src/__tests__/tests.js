import ArrayBufferConverter, { getBuffer } from "../js/app";

describe('ArrayBufferConverter', () => {
    test('converts ArrayBuffer to string', () => {
        const converter = new ArrayBufferConverter();
        const buffer = getBuffer();

        converter.load(buffer);
        const result = converter.toString();

        expect(result).toBe('{"data":{"user":{"id":1,"name":"Hitman","level":10}}}');
    });
});