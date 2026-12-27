import {
  assertDeescalationTransition,
  isTerminalDeescalationStatus,
} from './deescalation-lifecycle.util';

describe('deescalation-lifecycle.util', () => {
  it('allows REQUESTED → WAITING', () => {
    expect(() => assertDeescalationTransition('REQUESTED', 'WAITING')).not.toThrow();
  });

  it('blocks COMPLETED → IN_PROGRESS', () => {
    expect(() => assertDeescalationTransition('COMPLETED', 'IN_PROGRESS')).toThrow();
  });

  it('marks terminal statuses', () => {
    expect(isTerminalDeescalationStatus('COMPLETED')).toBe(true);
    expect(isTerminalDeescalationStatus('IN_PROGRESS')).toBe(false);
  });
});