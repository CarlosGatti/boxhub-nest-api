import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class DataAuditRunCountAggregate {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    status!: number;

    @Field(() => Int, {nullable:false})
    source!: number;

    @Field(() => Int, {nullable:false})
    sourceBaseUrl!: number;

    @Field(() => Int, {nullable:false})
    startedAt!: number;

    @Field(() => Int, {nullable:false})
    completedAt!: number;

    @Field(() => Int, {nullable:false})
    failedAt!: number;

    @Field(() => Int, {nullable:false})
    requestedByUserId!: number;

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

    @Field(() => Int, {nullable:false})
    errorMessage!: number;

    @Field(() => Int, {nullable:false})
    overviewMetrics!: number;

    @Field(() => Int, {nullable:false})
    contentInsights!: number;

    @Field(() => Int, {nullable:false})
    createdAt!: number;

    @Field(() => Int, {nullable:false})
    updatedAt!: number;

    @Field(() => Int, {nullable:false})
    _all!: number;
}
