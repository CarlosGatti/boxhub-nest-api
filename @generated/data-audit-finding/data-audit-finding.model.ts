import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DataAuditFindingCategory } from '../prisma/data-audit-finding-category.enum';
import { DataAuditFindingSeverity } from '../prisma/data-audit-finding-severity.enum';
import { DataAuditFindingStatus } from '../prisma/data-audit-finding-status.enum';
import { GraphQLJSON } from 'graphql-type-json';
import { DataAuditRun } from '../data-audit-run/data-audit-run.model';
import { DataAuditProfile } from '../data-audit-profile/data-audit-profile.model';

@ObjectType()
export class DataAuditFinding {

    @Field(() => ID, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    auditRunId!: number;

    @Field(() => Int, {nullable:true})
    profileId!: number | null;

    @Field(() => DataAuditFindingCategory, {nullable:false})
    category!: keyof typeof DataAuditFindingCategory;

    @Field(() => DataAuditFindingSeverity, {nullable:false})
    severity!: keyof typeof DataAuditFindingSeverity;

    @Field(() => DataAuditFindingStatus, {nullable:false,defaultValue:'OPEN'})
    status!: keyof typeof DataAuditFindingStatus;

    @Field(() => String, {nullable:false})
    ruleCode!: string;

    @Field(() => String, {nullable:false})
    title!: string;

    @Field(() => String, {nullable:false})
    description!: string;

    @Field(() => String, {nullable:true})
    fieldPath!: string | null;

    @Field(() => GraphQLJSON, {nullable:true})
    expectedValue!: any | null;

    @Field(() => GraphQLJSON, {nullable:true})
    actualValue!: any | null;

    @Field(() => GraphQLJSON, {nullable:true})
    evidence!: any | null;

    @Field(() => String, {nullable:true})
    recommendation!: string | null;

    @Field(() => Int, {nullable:true})
    reviewedByUserId!: number | null;

    @Field(() => Date, {nullable:true})
    reviewedAt!: Date | null;

    @Field(() => String, {nullable:true})
    reviewNote!: string | null;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => DataAuditRun, {nullable:false})
    auditRun?: DataAuditRun;

    @Field(() => DataAuditProfile, {nullable:true})
    profile?: DataAuditProfile | null;
}
