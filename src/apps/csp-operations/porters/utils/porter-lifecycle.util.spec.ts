import {
  assertPorterEndTransition,
  isActivePorterStatus,
} from './porter-lifecycle.util';

describe('porter-lifecycle.util', () => {
  it('allows ACTIVE → WITHDRAWN', () => {
    expect(() => assertPorterEndTransition('ACTIVE', 'WITHDRAWN')).not.toThrow();
  });

  it('rejects COMPLETED → WITHDRAWN', () => {
    expect(() => assertPorterEndTransition('COMPLETED', 'WITHDRAWN')).toThrow();
  });

  it('identifies active status', () => {
    expect(isActivePorterStatus('ACTIVE')).toBe(true);
    expect(isActivePorterStatus('WITHDRAWN')).toBe(false);
  });
});