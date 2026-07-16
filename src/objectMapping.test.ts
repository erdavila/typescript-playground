import test from 'node:test';
import assert from 'node:assert/strict';
import { mapEntries } from './objectMapping.js';

function assertType<T>(_: T) {}

test('mapEntries', () => {
  const input = {
    a: 'the-value',
    b: 123456,
    c: true,
  };

  const output = mapEntries(input, (key, value) => {
    switch (key) {
      case 'a':
        // Ok
        assertType<string>(value);

        // @ts-expect-error: Argument of type 'string' is not assignable to parameter of type 'number'.
        assertType<number>(value);

        // @ts-expect-error: Argument of type 'string' is not assignable to parameter of type 'boolean'.
        assertType<boolean>(value);

        assert.equal(value, 'the-value');
        return ['d' as const, 142857];

      case 'b':
        // @ts-expect-error: Argument of type 'number' is not assignable to parameter of type 'string'.
        assertType<string>(value);

        // Ok
        assertType<number>(value);

        // @ts-expect-error: Argument of type 'number' is not assignable to parameter of type 'boolean'.
        assertType<boolean>(value);

        assert.equal(value, 123456);
        return ['e' as const, false];

      case 'c':
        // @ts-expect-error: Argument of type 'boolean' is not assignable to parameter of type 'string'.
        assertType<string>(value);

        // @ts-expect-error: Argument of type 'boolean' is not assignable to parameter of type 'number'.
        assertType<number>(value);

        // Ok
        assertType<boolean>(value);

        assert.equal(value, true);
        return [key, 'another-value'];

      default:
        assert.fail(`Unexpected key: ${key}`);
    }
  });

  type Expected = { c: string; d: number; e: boolean };
  const expected: Expected = {
    c: 'another-value',
    d: 142857,
    e: false,
  };

  assertType<Expected>(output);
  assert.deepEqual(output, expected);
});
