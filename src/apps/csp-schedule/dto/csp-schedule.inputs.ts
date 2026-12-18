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
  ValidateNested,
} from 'class-validator';
import {
  CspAbsenceType,
  CspAssignmentType,
} from '../csp-schedule-graphql.enums';

@InputType()
export class CspUnitScopeInput {
  @Field(() => String)
  @IsString()
  unitCode!: string;
}

@InputType()
export class CspMonthScopeInput extends CspUnitScopeInput {
  @Field(() => Int)
  @IsInt()
  year!: number;

  @Field(() => Int)
  @IsInt()
  month!: number;
}

@InputType()
export class CspCreateDraftInput extends CspMonthScopeInput {
  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  correctionNote?: string;

  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsString()
  parentRevisionId?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  idempotencyKey?: string;
}

@InputType()
export class CspPreviewNextMonthInput extends CspMonthScopeInput {
  @Field(() => Boolean)
  @IsBoolean()
  useRotation!: boolean;

  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsString()
  rotationId?: string;
}

@InputType()
export class CspAssignmentEditInput {
  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsString()
  id?: string;

  @Field(() => ID)
  @IsString()
  employeeId!: string;

  @Field(() => GraphQLISODateTime)
  @Type(() => Date)
  @IsDate()
  operationalDate!: Date;

  @Field(() => ID)
  @IsString()
  shiftTemplateId!: string;

  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsString()
  postId?: string;

  @Field(() => CspAssignmentType, { nullable: true })
  @IsOptional()
  @IsEnum(CspAssignmentType)
  assignmentType?: CspAssignmentType;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  scheduleCode?: string;

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  @IsBoolean()
  delete?: boolean;
}

@InputType()
export class CspBatchEditInput {
  @Field(() => String)
  @IsString()
  unitCode!: string;

  @Field(() => ID)
  @IsString()
  revisionId!: string;

  @Field(() => Int)
  @IsInt()
  expectedLockVersion!: number;

  @Field(() => [CspAssignmentEditInput])
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CspAssignmentEditInput)
  edits!: CspAssignmentEditInput[];

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  idempotencyKey?: string;
}

@InputType()
export class CspPublishInput {
  @Field(() => String)
  @IsString()
  unitCode!: string;

  @Field(() => ID)
  @IsString()
  revisionId!: string;

  @Field(() => Int)
  @IsInt()
  expectedLockVersion!: number;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  reason?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  idempotencyKey?: string;
}

@InputType()
export class CspRecordAbsenceInput {
  @Field(() => String)
  @IsString()
  unitCode!: string;

  @Field(() => ID)
  @IsString()
  revisionId!: string;

  @Field(() => ID)
  @IsString()
  assignmentId!: string;

  @Field(() => CspAbsenceType, { nullable: true })
  @IsOptional()
  @IsEnum(CspAbsenceType)
  absenceType?: CspAbsenceType;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  note?: string;

  @Field(() => Int)
  @IsInt()
  expectedLockVersion!: number;
}

@InputType()
export class CspRemoveAbsenceInput {
  @Field(() => String)
  @IsString()
  unitCode!: string;

  @Field(() => ID)
  @IsString()
  revisionId!: string;

  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsString()
  absenceId?: string;

  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsString()
  assignmentId?: string;

  @Field(() => Int)
  @IsInt()
  expectedLockVersion!: number;
}

@InputType()
export class CspAssignReplacementInput {
  @Field(() => String)
  @IsString()
  unitCode!: string;

  @Field(() => ID)
  @IsString()
  revisionId!: string;

  @Field(() => ID)
  @IsString()
  absenceId!: string;

  @Field(() => ID)
  @IsString()
  coverEmployeeId!: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  note?: string;

  @Field(() => Int)
  @IsInt()
  expectedLockVersion!: number;
}

@InputType()
export class CspDailyRosterInput extends CspUnitScopeInput {
  @Field(() => GraphQLISODateTime)
  @Type(() => Date)
  @IsDate()
  operationalDate!: Date;

  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsString()
  revisionId?: string;

  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsString()
  teamId?: string;

  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsString()
  shiftTemplateId?: string;
}

@InputType()
export class CspScheduleMonthQueryInput extends CspMonthScopeInput {
  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsString()
  revisionId?: string;

  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsString()
  teamId?: string;

  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsString()
  shiftTemplateId?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  search?: string;
}
