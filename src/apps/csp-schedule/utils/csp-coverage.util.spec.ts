import { computeCoverageCells } from './csp-coverage.util';

describe('csp-coverage.util', () => {
  const rules = [
    {
      postId: 'post1',
      shiftTemplateId: 'shift1',
      weekday: null,
      requiredCount: 2,
      needsReview: false,
    },
  ];

  it('one absence creates one pending when two required and two present', () => {
    const lines = [
      {
        assignmentId: 'a1',
        employeeId: 'e1',
        postId: 'post1',
        shiftTemplateId: 'shift1',
        operationalDateKey: '2026-12-01',
        absent: true,
        isReplacementCover: false,
      },
      {
        assignmentId: 'a2',
        employeeId: 'e2',
        postId: 'post1',
        shiftTemplateId: 'shift1',
        operationalDateKey: '2026-12-01',
        absent: false,
        isReplacementCover: false,
      },
    ];
    const cells = computeCoverageCells(rules, lines);
    const cell = cells.find((c) => c.operationalDateKey === '2026-12-01');
    expect(cell?.required).toBe(2);
    expect(cell?.filled).toBe(1);
    expect(cell?.pending).toBe(1);
  });

  it('replacement cover closes pending without duplicate presence', () => {
    const lines = [
      {
        assignmentId: 'a1',
        employeeId: 'e1',
        postId: 'post1',
        shiftTemplateId: 'shift1',
        operationalDateKey: '2026-12-01',
        absent: true,
        isReplacementCover: false,
      },
      {
        assignmentId: 'a2',
        employeeId: 'e2',
        postId: 'post1',
        shiftTemplateId: 'shift1',
        operationalDateKey: '2026-12-01',
        absent: false,
        isReplacementCover: false,
      },
      {
        assignmentId: 'a3',
        employeeId: 'e3',
        postId: 'post1',
        shiftTemplateId: 'shift1',
        operationalDateKey: '2026-12-01',
        absent: false,
        isReplacementCover: true,
      },
    ];
    const cells = computeCoverageCells(rules, lines);
    const cell = cells.find((c) => c.operationalDateKey === '2026-12-01');
    expect(cell?.filled).toBe(2);
    expect(cell?.pending).toBe(0);
  });
});