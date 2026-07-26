import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class DataAuditRunAvgAggregate {

    @Field(() => Float, {nullable:true})
    id?: number;

    @Field(() => Float, {nullable:true})
    requestedByUserId?: number;

    @Field(() => Float, {nullable:true})
    requestCount?: number;

    @Field(() => Float, {nullable:true})
    profileCount?: number;

    @Field(() => Float, {nullable:true})
    agentCount?: number;

    @Field(() => Float, {nullable:true})
    lenderCount?: number;

    @Field(() => Float, {nullable:true})
    newProfileCount?: number;

    @Field(() => Float, {nullable:true})
    changedProfileCount?: number;

    @Field(() => Float, {nullable:true})
    removedProfileCount?: number;

    @Field(() => Float, {nullable:true})
    discrepancyCount?: number;

    @Field(() => Float, {nullable:true})
    exposureFindingCount?: number;

    @Field(() => Float, {nullable:true})
    schemaFieldCount?: number;
}
