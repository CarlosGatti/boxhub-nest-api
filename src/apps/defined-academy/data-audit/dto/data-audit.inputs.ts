import { Field, InputType, Int } from '@nestjs/graphql';
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';
import { DataAuditFieldClassification } from '@generated/prisma/data-audit-field-classification.enum';
import { DataAuditFindingStatus } from '@generated/prisma/data-audit-finding-status.enum';

@InputType()
export class DataAuditProfilesFilterInput {
  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  auditRunId?: number;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  search?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  agentType?: string;

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  @IsBoolean()
  isVerified?: boolean;

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  @IsBoolean()
  isPublic?: boolean;

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  @IsBoolean()
  isProfileComplete?: boolean;

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  @IsBoolean()
  hasEmail?: boolean;

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  @IsBoolean()
  hasPhone?: boolean;

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  @IsBoolean()
  hasDocumentReferences?: boolean;

  @Field(() => Int, { nullable: true, defaultValue: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  skip?: number;

  @Field(() => Int, { nullable: true, defaultValue: 25 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(100)
  take?: number;
}

@InputType()
export class DataAuditFindingsFilterInput {
  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  auditRunId?: number;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  category?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  severity?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  status?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  ruleCode?: string;

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  @IsBoolean()
  exposureOnly?: boolean;

  @Field(() => Int, { nullable: true, defaultValue: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  skip?: number;

  @Field(() => Int, { nullable: true, defaultValue: 50 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(200)
  take?: number;
}

@InputType()
export class UpdateDataAuditFindingStatusInput {
  @Field(() => DataAuditFindingStatus)
  @IsEnum(DataAuditFindingStatus)
  status: DataAuditFindingStatus;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  reviewNote?: string;
}

@InputType()
export class UpdateDataAuditSchemaFieldInput {
  @Field(() => DataAuditFieldClassification, { nullable: true })
  @IsOptional()
  @IsEnum(DataAuditFieldClassification)
  classification?: DataAuditFieldClassification;

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  @IsBoolean()
  expectedPublic?: boolean | null;

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  @IsBoolean()
  academyUseful?: boolean | null;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  notes?: string | null;
}
