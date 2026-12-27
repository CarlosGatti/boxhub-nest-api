import { Field, GraphQLISODateTime, ID, InputType, Int } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsDate,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import {
  CspDeescalationStatus,
  CspDisplayPrivacyMode,
  CspDisplayTheme,
  CspInmateRecordStatus,
  CspInmateTemporaryStatusKind,
} from '../csp-operations-graphql.enums';

@InputType()
export class CspFacilityScopeInput {
  @Field(() => String)
  @IsString()
  facilityCode!: string;
}

@InputType()
export class CspHousingPodsInput extends CspFacilityScopeInput {
  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsString()
  podId?: string;
}

@InputType()
export class CspInmatesQueryInput extends CspFacilityScopeInput {
  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  search?: string;

  @Field(() => CspInmateRecordStatus, { nullable: true })
  @IsOptional()
  @IsEnum(CspInmateRecordStatus)
  recordStatus?: CspInmateRecordStatus;

  @Field(() => Int, { defaultValue: 0 })
  @IsInt()
  @Min(0)
  skip!: number;

  @Field(() => Int, { defaultValue: 25 })
  @IsInt()
  @Min(1)
  @Max(100)
  take!: number;
}

@InputType()
export class CspUpsertInmateInput extends CspFacilityScopeInput {
  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsString()
  id?: string;

  @Field(() => String)
  @IsString()
  @MaxLength(32)
  institutionalId!: string;

  @Field(() => String)
  @IsString()
  @MaxLength(80)
  firstName!: string;

  @Field(() => String)
  @IsString()
  @MaxLength(80)
  lastName!: string;

  @Field(() => CspInmateRecordStatus, { nullable: true })
  @IsOptional()
  @IsEnum(CspInmateRecordStatus)
  recordStatus?: CspInmateRecordStatus;
}

@InputType()
export class CspAssignInmateHousingInput extends CspFacilityScopeInput {
  @Field(() => ID)
  @IsString()
  inmateId!: string;

  @Field(() => ID)
  @IsString()
  cellId!: string;

  @Field(() => GraphQLISODateTime)
  @Type(() => Date)
  @IsDate()
  startedAt!: Date;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  note?: string;
}

@InputType()
export class CspSetInmateTemporaryStatusInput extends CspFacilityScopeInput {
  @Field(() => ID)
  @IsString()
  inmateId!: string;

  @Field(() => CspInmateTemporaryStatusKind)
  @IsEnum(CspInmateTemporaryStatusKind)
  statusKind!: CspInmateTemporaryStatusKind;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  note?: string;
}

@InputType()
export class CspRecordAccountabilitySnapshotInput extends CspFacilityScopeInput {
  @Field(() => Int)
  @IsInt()
  @Min(0)
  onGround!: number;

  @Field(() => Int)
  @IsInt()
  @Min(0)
  offGround!: number;
}

@InputType()
export class CspDeescalationRequestsQueryInput extends CspFacilityScopeInput {
  @Field(() => [CspDeescalationStatus], { nullable: true })
  @IsOptional()
  @IsArray()
  @IsEnum(CspDeescalationStatus, { each: true })
  statuses?: CspDeescalationStatus[];

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  search?: string;

  @Field(() => Int, { defaultValue: 0 })
  @IsInt()
  @Min(0)
  skip!: number;

  @Field(() => Int, { defaultValue: 25 })
  @IsInt()
  @Min(1)
  @Max(100)
  take!: number;
}

@InputType()
export class CspCreateDeescalationRequestInput extends CspFacilityScopeInput {
  @Field(() => ID)
  @IsString()
  inmateId!: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  administrativeNote?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  createdShiftCode?: string;
}

@InputType()
export class CspTransitionDeescalationRequestInput extends CspFacilityScopeInput {
  @Field(() => ID)
  @IsString()
  requestId!: string;

  @Field(() => CspDeescalationStatus)
  @IsEnum(CspDeescalationStatus)
  toStatus!: CspDeescalationStatus;

  @Field(() => Int)
  @IsInt()
  expectedLockVersion!: number;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  note?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  assignedTeamLabel?: string;
}

@InputType()
export class CspAcknowledgeShiftHandoffInput extends CspFacilityScopeInput {
  @Field(() => ID)
  @IsString()
  handoffId!: string;

  @Field(() => [ID])
  @IsArray()
  @IsString({ each: true })
  requestIds!: string[];

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  fromShiftCode?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  toShiftCode?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  note?: string;
}

@InputType()
export class CspUpsertDisplayProfileInput extends CspFacilityScopeInput {
  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsString()
  id?: string;

  @Field(() => String)
  @IsString()
  code!: string;

  @Field(() => String)
  @IsString()
  name!: string;

  @Field(() => CspDisplayTheme, { nullable: true })
  @IsOptional()
  @IsEnum(CspDisplayTheme)
  theme?: CspDisplayTheme;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  timezone?: string;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  @Min(5)
  @Max(3600)
  refreshSeconds?: number;

  @Field(() => CspDisplayPrivacyMode, { nullable: true })
  @IsOptional()
  @IsEnum(CspDisplayPrivacyMode)
  privacyMode?: CspDisplayPrivacyMode;

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  active?: boolean;
}

@InputType()
export class CspCreateDisplaySessionInput extends CspFacilityScopeInput {
  @Field(() => String)
  @IsString()
  profileCode!: string;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  @Min(300)
  @Max(86400)
  ttlSeconds?: number;
}

@InputType()
export class CspRevokeDisplaySessionInput extends CspFacilityScopeInput {
  @Field(() => ID)
  @IsString()
  sessionId!: string;
}