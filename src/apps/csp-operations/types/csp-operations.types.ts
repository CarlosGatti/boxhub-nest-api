import { Field, Float, ID, Int, ObjectType } from '@nestjs/graphql';
import {
  CspAdministrativeAreaType,
  CspDeescalationStatus,
  CspDisplayPrivacyMode,
  CspDisplayTheme,
  CspFacilityRole,
  CspHousingTierKind,
  CspInmateRecordStatus,
  CspInmateTemporaryStatusKind,
  CspAccountabilitySnapshotSource,
} from '../csp-operations-graphql.enums';

@ObjectType()
export class CspOperationsContextView {
  @Field(() => String)
  facilityCode!: string;

  @Field(() => String)
  facilityName!: string;

  @Field(() => String)
  timezone!: string;

  @Field(() => CspFacilityRole)
  role!: CspFacilityRole;

  @Field(() => Boolean)
  canManageHousing!: boolean;

  @Field(() => Boolean)
  canViewHousing!: boolean;

  @Field(() => Boolean)
  canManageDeescalation!: boolean;

  @Field(() => Boolean)
  canManageDisplay!: boolean;

  @Field(() => Boolean)
  canViewPorters!: boolean;

  @Field(() => Boolean)
  canManagePorterPositions!: boolean;

  @Field(() => Boolean)
  canManagePorterAssignments!: boolean;

  @Field(() => Boolean)
  canManagePorterCalendar!: boolean;

  @Field(() => String, { nullable: true })
  scheduleUnitCode?: string | null;
}

@ObjectType()
export class CspHousingCellView {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  code!: string;

  @Field(() => String)
  label!: string;

  @Field(() => Int)
  capacity!: number;

  @Field(() => Int)
  occupied!: number;
}

@ObjectType()
export class CspHousingTierView {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  code!: string;

  @Field(() => String)
  label!: string;

  @Field(() => CspHousingTierKind)
  tierKind!: CspHousingTierKind;

  @Field(() => [CspHousingCellView])
  cells!: CspHousingCellView[];
}

@ObjectType()
export class CspHousingDayroomView {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  code!: string;

  @Field(() => String)
  label!: string;

  @Field(() => [CspHousingTierView])
  tiers!: CspHousingTierView[];
}

@ObjectType()
export class CspHousingPodView {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  code!: string;

  @Field(() => String)
  label!: string;

  @Field(() => [CspHousingDayroomView])
  dayrooms!: CspHousingDayroomView[];
}

@ObjectType()
export class CspHousingDashboardView {
  @Field(() => String)
  facilityCode!: string;

  @Field(() => [CspHousingPodView])
  pods!: CspHousingPodView[];

  @Field(() => Date)
  lastUpdatedAt!: Date;

  @Field(() => Int)
  openDeescalationCount!: number;
}

@ObjectType()
export class CspInmateAssignmentView {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  cellCode!: string;

  @Field(() => String)
  podLabel!: string;

  @Field(() => Date)
  startedAt!: Date;

  @Field(() => Date, { nullable: true })
  endedAt?: Date | null;

  @Field(() => Int)
  durationDays!: number;

  @Field(() => Date, { nullable: true })
  verifiedAt?: Date | null;
}

@ObjectType()
export class CspInmateView {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  institutionalId!: string;

  @Field(() => String)
  firstName!: string;

  @Field(() => String)
  lastName!: string;

  @Field(() => CspInmateRecordStatus)
  recordStatus!: CspInmateRecordStatus;

  @Field(() => CspInmateAssignmentView, { nullable: true })
  currentAssignment?: CspInmateAssignmentView | null;

  @Field(() => CspInmateTemporaryStatusKind, { nullable: true })
  currentTemporaryStatus?: CspInmateTemporaryStatusKind | null;
}

@ObjectType()
export class CspInmateListView {
  @Field(() => [CspInmateView])
  items!: CspInmateView[];

  @Field(() => Int)
  total!: number;

  @Field(() => Int)
  skip!: number;

  @Field(() => Int)
  take!: number;
}

@ObjectType()
export class CspAccountabilitySummaryView {
  @Field(() => Int)
  onGround!: number;

  @Field(() => Int)
  offGround!: number;

  @Field(() => Int)
  headcount!: number;

  @Field(() => Int)
  unverifiedCount!: number;

  @Field(() => Int)
  reconciliationRequired!: number;

  @Field(() => Date, { nullable: true })
  snapshotCapturedAt?: Date | null;

  @Field(() => CspAccountabilitySnapshotSource, { nullable: true })
  snapshotSource?: CspAccountabilitySnapshotSource | null;
}

@ObjectType()
export class CspDeescalationEventView {
  @Field(() => ID)
  id!: string;

  @Field(() => CspDeescalationStatus, { nullable: true })
  fromStatus?: CspDeescalationStatus | null;

  @Field(() => CspDeescalationStatus)
  toStatus!: CspDeescalationStatus;

  @Field(() => Date)
  occurredAt!: Date;

  @Field(() => String, { nullable: true })
  note?: string | null;
}

@ObjectType()
export class CspDeescalationRequestView {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  publicId!: string;

  @Field(() => CspDeescalationStatus)
  status!: CspDeescalationStatus;

  @Field(() => Int)
  lockVersion!: number;

  @Field(() => Date)
  requestedAt!: Date;

  @Field(() => String, { nullable: true })
  assignedTeamLabel?: string | null;

  @Field(() => String, { nullable: true })
  administrativeNote?: string | null;

  @Field(() => String, { nullable: true })
  createdShiftCode?: string | null;

  @Field(() => ID)
  inmateId!: string;

  @Field(() => String)
  inmateInstitutionalId!: string;

  @Field(() => String)
  inmateDisplayName!: string;

  @Field(() => Float)
  ageHours!: number;

  @Field(() => [CspDeescalationEventView])
  events!: CspDeescalationEventView[];
}

@ObjectType()
export class CspDeescalationRequestListView {
  @Field(() => [CspDeescalationRequestView])
  items!: CspDeescalationRequestView[];

  @Field(() => Int)
  total!: number;

  @Field(() => Int)
  skip!: number;

  @Field(() => Int)
  take!: number;
}

@ObjectType()
export class CspDeescalationMetricsView {
  @Field(() => Int)
  total!: number;

  @Field(() => Int)
  pending!: number;

  @Field(() => Int)
  completed!: number;

  @Field(() => Int)
  pendingHandoff!: number;
}

@ObjectType()
export class CspDisplayProfileView {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  code!: string;

  @Field(() => String)
  name!: string;

  @Field(() => CspDisplayTheme)
  theme!: CspDisplayTheme;

  @Field(() => String)
  timezone!: string;

  @Field(() => Int)
  refreshSeconds!: number;

  @Field(() => CspDisplayPrivacyMode)
  privacyMode!: CspDisplayPrivacyMode;

  @Field(() => Boolean)
  active!: boolean;
}

@ObjectType()
export class CspCreateDisplaySessionResult {
  @Field(() => ID)
  sessionId!: string;

  @Field(() => String)
  sessionToken!: string;

  @Field(() => Date)
  expiresAt!: Date;
}

@ObjectType()
export class CspDisplayBoardView {
  @Field(() => String)
  facilityName!: string;

  @Field(() => String)
  timezone!: string;

  @Field(() => Int)
  refreshSeconds!: number;

  @Field(() => CspAccountabilitySummaryView)
  accountability!: CspAccountabilitySummaryView;

  @Field(() => Int)
  openDeescalationCount!: number;

  @Field(() => Int)
  waitingListCount!: number;

  @Field(() => Date)
  serverTime!: Date;

  @Field(() => Date, { nullable: true })
  lastSyncAt?: Date | null;

  @Field(() => Boolean)
  stale!: boolean;

  @Field(() => Boolean)
  connectionOk!: boolean;
}