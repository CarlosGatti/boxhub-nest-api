/** QRACK app code for shared billing module. */
export const QRACK_APP_CODE = 'QRACK';

/** Free-tier limits — Pro subscribers (isEntitled) have no caps. */
export const QRACK_FREE_LIMITS = {
  maxStorages: 1,
  maxContainers: 10,
  maxItems: 100,
  maxMembersPerStorage: 1,
} as const;

export const QRACK_UPGRADE_MESSAGE =
  'Upgrade to QRACK Pro to unlock this feature.';
