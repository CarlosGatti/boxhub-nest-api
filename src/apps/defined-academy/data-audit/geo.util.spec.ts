import {
  parseLocationToken,
  resolveCityCoordinates,
} from './utils/geo.util';

describe('geo.util', () => {
  it('parses co_colorado_springs slugs', () => {
    expect(parseLocationToken('co_colorado_springs')).toEqual({
      stateCode: 'co',
      cityKey: 'colorado springs',
      displayCity: 'Colorado Springs',
      displayLabel: 'Colorado Springs, CO',
    });
  });

  it('resolves known city coordinates', () => {
    const point = resolveCityCoordinates('co_colorado_springs');
    expect(point?.source).toBe('lookup');
    expect(point?.lat).toBeCloseTo(38.8339, 2);
    expect(point?.lng).toBeCloseTo(-104.8214, 2);
  });
});
