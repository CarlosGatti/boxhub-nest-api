import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DataAuditFindingCategory } from '../prisma/data-audit-finding-category.enum';
import { DataAuditFindingSeverity } from '../prisma/data-audit-finding-severity.enum';
import { DataAuditFindingStatus } from '../prisma/data-audit-finding-status.enum';

@ObjectType()
export class DataAuditFindingMinAggregate {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => Int, {nullable:true})
    auditRunId?: number;

    @Field(() => Int, {nullable:true})
    profileId?: number;

    @Field(() => DataAuditFindingCategory, {nullable:true})
    category?: keyof typeof DataAuditFindingCategory;

    @Field(() => DataAuditFindingSeverity, {nullable:true})
    severity?: keyof typeof DataAuditFindingSeverity;

    @Field(() => DataAuditFindingStatus, {nullable:true})
    status?: keyof typeof DataAuditFindingStatus;

    @Field(() => String, {nullable:true})
    ruleCode?: string;

    @Field(() => String, {nullable:true})
    title?: string;

    @Field(() => String, {nullable:true})
    description?: string;

    @Field(() => String, {nullable:true})
    fieldPath?: string;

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
}
