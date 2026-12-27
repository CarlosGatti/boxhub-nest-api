import {
  generateDisplaySessionToken,
  hashDisplaySessionToken,
} from './display-token.util';

describe('display-token.util', () => {
  it('hashes token deterministically', () => {
    const t = 'demo-token';
    expect(hashDisplaySessionToken(t)).toEqual(hashDisplaySessionToken(t));
  });

  it('generates unique tokens', () => {
    expect(generateDisplaySessionToken()).not.toEqual(generateDisplaySessionToken());
  });
});