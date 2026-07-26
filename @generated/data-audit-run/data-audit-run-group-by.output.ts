import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DataAuditRunStatus } from '../prisma/data-audit-run-status.enum';
import { GraphQLJSON } from 'graphql-type-json';
import { DataAuditRunCountAggregate } from './data-audit-run-count-aggregate.output';
import { DataAuditRunAvgAggregate } from './data-audit-run-avg-aggregate.output';
import { DataAuditRunSumAggregate } from './data-audit-run-sum-aggregate.output';
import { DataAuditRunMinAggregate } from './data-audit-run-min-aggregate.output';
import { DataAuditRunMaxAggregate } from './data-audit-run-max-aggregate.output';

@ObjectType()
export class DataAuditRunGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => DataAuditRunStatus, {nullable:false})
    status!: keyof typeof DataAuditRunStatus;

    @Field(() => String, {nullable:false})
    source!: string;

    @Field(() => String, {nullable:true})
    sourceBaseUrl?: string;

    @Field(() => Date, {nullable:true})
    startedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    completedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    failedAt?: Date | string;

    @Field(() => Int, {nullable:true})
    requestedByUserId?: number;

    @Field(() => Int, {nullable:false})
    requestCount!: number;

    @Field(() => Int, {nullable:false})
    profileCount!: number;

    @Field(() => Int, {nullable:false})
    agentCount!: number;

    @Field(() => Int, {nullable:false})
    lenderCount!: number;

    @Field(() => Int, {nullable:false})
    newProfileCount!: number;

    @Field(() => Int, {nullable:false})
    changedProfileCount!: number;

    @Field(() => Int, {nullable:false})
    removedProfileCount!: number;

    @Field(() => Int, {nullable:false})
    discrepancyCount!: number;

    @Field(() => Int, {nullable:false})
    exposureFindingCount!: number;

    @Field(() => Int, {nullable:false})
    schemaFieldCount!: number;

    @Field(() => String, {nullable:true})
    errorMessage?: string;

    @Field(() => GraphQLJSON, {nullable:true})
    overviewMetrics?: any;

    @Field(() => GraphQLJSON, {nullable:true})
    contentInsights?: any;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => DataAuditRunCountAggregate, {nullable:true})
    _count?: DataAuditRunCountAggregate;

    @Field(() => DataAuditRunAvgAggregate, {nullable:true})
    _avg?: DataAuditRunAvgAggregate;

    @Field(() => DataAuditRunSumAggregate, {nullable:true})
    _sum?: DataAuditRunSumAggregate;

    @Field(() => DataAuditRunMinAggregate, {nullable:true})
    _min?: DataAuditRunMinAggregate;

    @Field(() => DataAuditRunMaxAggregate, {nullable:true})
    _max?: DataAuditRunMaxAggregate;
}
