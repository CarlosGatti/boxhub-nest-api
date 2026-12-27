import { Field, GraphQLISODateTime, ID, InputType, Int } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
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
  CspPorterAssignmentStatus,
  CspPorterCalendarExceptionType,
} from '../../csp-operations-graphql.enums';
import { CspFacilityScopeInput } from '../../dto/csp-operations.inputs';

@InputType()
export class CspPorterAssignmentsQueryInput extends CspFacilityScopeInput {
  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsString()
  positionId?: string;

  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsString()
  inmateId?: string;

  @Field(() => [CspPorterAssignmentStatus], { nullable: true })
  @IsOptional()
  @IsArray()
  @IsEnum(CspPorterAssignmentStatus, { each: true })
  statuses?: CspPorterAssignmentStatus[];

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
export class CspPorterAssignmentScopeInput extends CspFacilityScopeInput {
  @Field(() => ID)
  @IsString()
  assignmentId!: string;
}

@InputType()
export class CspUpsertPorterPositionInput extends CspFacilityScopeInput {
  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsString()
  id?: string;

  @Field(() => String)
  @IsString()
  code!: string;

  @Field(() => String)
  @IsString()
  label!: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  description?: string;

  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsString()
  administrativeAreaId?: string;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(50)
  maxActiveAssignments?: number;

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  @IsBoolean()
  active?: boolean;
}

@InputType()
export class CspCreatePorterAssignmentInput extends CspFacilityScopeInput {
  @Field(() => ID)
  @IsString()
  positionId!: string;

  @Field(() => ID)
  @IsString()
  inmateId!: string;

  @Field(() => GraphQLISODateTime)
  @Type(() => Date)
  @IsDate()
  voluntaryParticipationConfirmedAt!: Date;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  administrativeNote?: string;
}

@InputType()
export class CspEndPorterAssignmentInput extends CspFacilityScopeInput {
  @Field(() => ID)
  @IsString()
  assignmentId!: string;

  @Field(() => CspPorterAssignmentStatus)
  @IsEnum(CspPorterAssignmentStatus)
  endStatus!: CspPorterAssignmentStatus;

  @Field(() => String)
  @IsString()
  @MaxLength(500)
  reason!: string;

  @Field(() => Int)
  @IsInt()
  expectedLockVersion!: number;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  administrativeNote?: string;
}

@InputType()
export class CspReplacePorterAssignmentInput extends CspFacilityScopeInput {
  @Field(() => ID)
  @IsString()
  assignmentId!: string;

  @Field(() => ID)
  @IsString()
  replacementInmateId!: string;

  @Field(() => GraphQLISODateTime)
  @Type(() => Date)
  @IsDate()
  voluntaryParticipationConfirmedAt!: Date;

  @Field(() => Int)
  @IsInt()
  expectedLockVersion!: number;

  @Field(() => String)
  @IsString()
  @MaxLength(500)
  reason!: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  administrativeNote?: string;
}

@InputType()
export class CspUpsertPorterWorkCalendarInput extends CspFacilityScopeInput {
  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsString()
  id?: string;

  @Field(() => String)
  @IsString()
  label!: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  timezone?: string;

  @Field(() => [Int])
  @IsArray()
  @IsInt({ each: true })
  configuredWorkdays!: number[];

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  @IsBoolean()
  active?: boolean;
}

@InputType()
export class CspUpsertPorterCalendarExceptionInput extends CspFacilityScopeInput {
  @Field(() => ID)
  @IsString()
  calendarId!: string;

  @Field(() => GraphQLISODateTime)
  @Type(() => Date)
  @IsDate()
  date!: Date;

  @Field(() => CspPorterCalendarExceptionType)
  @IsEnum(CspPorterCalendarExceptionType)
  exceptionType!: CspPorterCalendarExceptionType;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  reason?: string;
}