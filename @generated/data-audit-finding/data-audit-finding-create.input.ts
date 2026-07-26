import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditFindingCategory } from '../prisma/data-audit-finding-category.enum';
import { DataAuditFindingSeverity } from '../prisma/data-audit-finding-severity.enum';
import { DataAuditFindingStatus } from '../prisma/data-audit-finding-status.enum';
import { GraphQLJSON } from 'graphql-type-json';
import { Int } from '@nestjs/graphql';
import { DataAuditRunCreateNestedOneWithoutFindingsInput } from '../data-audit-run/data-audit-run-create-nested-one-without-findings.input';
import { DataAuditProfileCreateNestedOneWithoutFindingsInput } from '../data-audit-profile/data-audit-profile-create-nested-one-without-findings.input';

@InputType()
export class DataAuditFindingCreateInput {

    @Field(() => DataAuditFindingCategory, {nullable:false})
    category!: keyof typeof DataAuditFindingCategory;

    @Field(() => DataAuditFindingSeverity, {nullable:false})
    severity!: keyof typeof DataAuditFindingSeverity;

    @Field(() => DataAuditFindingStatus, {nullable:true})
    status?: keyof typeof DataAuditFindingStatus;

    @Field(() => String, {nullable:false})
    ruleCode!: string;

    @Field(() => String, {nullable:false})
    title!: string;

    @Field(() => String, {nullable:false})
    description!: string;

    @Field(() => String, {nullable:true})
    fieldPath?: string;

    @Field(() => GraphQLJSON, {nullable:true})
    expectedValue?: any;

    @Field(() => GraphQLJSON, {nullable:true})
    actualValue?: any;

    @Field(() => GraphQLJSON, {nullable:true})
    evidence?: any;

    @Field(() => String, {nullable:true})
    recommendation?: string;

    @Field(() => Int, {nullable:true})
    reviewedByUserId?: number;

    @Field(() => Date, {nullable:true})
    reviewedAt?: Date | string;

    @Field(() => String, {nullable:true})
    reviewNote?: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => DataAuditRunCreateNestedOneWithoutFindingsInput, {nullable:false})
    auditRun!: DataAuditRunCreateNestedOneWithoutFindingsInput;

    @Field(() => DataAuditProfileCreateNestedOneWithoutFindingsInput, {nullable:true})
    profile?: DataAuditProfileCreateNestedOneWithoutFindingsInput;
}
