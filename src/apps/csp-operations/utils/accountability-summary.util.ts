export type AccountabilityInputs = {
  activeInmates: number;
  onGroundTemp: number;
  offGroundTemp: number;
  unverifiedAssignments: number;
};

export function buildAccountabilityTotals(input: AccountabilityInputs) {
  const headcount = input.activeInmates;
  const onGround = Math.min(input.onGroundTemp, headcount);
  const offGround = Math.min(input.offGroundTemp, Math.max(0, headcount - onGround));
  const reconciliationRequired = Math.max(
    0,
    onGround + offGround - headcount,
  );
  return {
    onGround,
    offGround,
    headcount,
    unverifiedCount: input.unverifiedAssignments,
    reconciliationRequired,
  };
}