import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DataAuditFindingCategory } from '../prisma/data-audit-finding-category.enum';
import { DataAuditFindingSeverity } from '../prisma/data-audit-finding-severity.enum';
import { DataAuditFindingStatus } from '../prisma/data-audit-finding-status.enum';
import { GraphQLJSON } from 'graphql-type-json';
import { DataAuditFindingCountAggregate } from './data-audit-finding-count-aggregate.output';
import { DataAuditFindingAvgAggregate } from './data-audit-finding-avg-aggregate.output';
import { DataAuditFindingSumAggregate } from './data-audit-finding-sum-aggregate.output';
import { DataAuditFindingMinAggregate } from './data-audit-finding-min-aggregate.output';
import { DataAuditFindingMaxAggregate } from './data-audit-finding-max-aggregate.output';

@ObjectType()
export class DataAuditFindingGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    auditRunId!: number;

    @Field(() => Int, {nullable:true})
    profileId?: number;

    @Field(() => DataAuditFindingCategory, {nullable:false})
    category!: keyof typeof DataAuditFindingCategory;

    @Field(() => DataAuditFindingSeverity, {nullable:false})
    severity!: keyof typeof DataAuditFindingSeverity;

    @Field(() => DataAuditFindingStatus, {nullable:false})
    status!: keyof typeof DataAuditFindingStatus;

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

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => DataAuditFindingCountAggregate, {nullable:true})
    _count?: DataAuditFindingCountAggregate;

    @Field(() => DataAuditFindingAvgAggregate, {nullable:true})
    _avg?: DataAuditFindingAvgAggregate;

    @Field(() => DataAuditFindingSumAggregate, {nullable:true})
    _sum?: DataAuditFindingSumAggregate;

    @Field(() => DataAuditFindingMinAggregate, {nullable:true})
    _min?: DataAuditFindingMinAggregate;

    @Field(() => DataAuditFindingMaxAggregate, {nullable:true})
    _max?: DataAuditFindingMaxAggregate;
}
