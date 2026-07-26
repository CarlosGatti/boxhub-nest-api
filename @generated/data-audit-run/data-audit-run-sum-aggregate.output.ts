import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class DataAuditRunSumAggregate {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => Int, {nullable:true})
    requestedByUserId?: number;

    @Field(() => Int, {nullable:true})
    requestCount?: number;

    @Field(() => Int, {nullable:true})
    profileCount?: number;

    @Field(() => Int, {nullable:true})
    agentCount?: number;

    @Field(() => Int, {nullable:true})
    lenderCount?: number;

    @Field(() => Int, {nullable:true})
    newProfileCount?: number;

    @Field(() => Int, {nullable:true})
    changedProfileCount?: number;

    @Field(() => Int, {nullable:true})
    removedProfileCount?: number;

    @Field(() => Int, {nullable:true})
    discrepancyCount?: number;

    @Field(() => Int, {nullable:true})
    exposureFindingCount?: number;

    @Field(() => Int, {nullable:true})
    schemaFieldCount?: number;
}
