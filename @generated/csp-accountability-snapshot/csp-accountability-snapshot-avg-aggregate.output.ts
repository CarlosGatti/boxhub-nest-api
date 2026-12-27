import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class CspAccountabilitySnapshotAvgAggregate {

    @Field(() => Float, {nullable:true})
    onGround?: number;

    @Field(() => Float, {nullable:true})
    offGround?: number;

    @Field(() => Float, {nullable:true})
    headcount?: number;

    @Field(() => Float, {nullable:true})
    unverifiedCount?: number;

    @Field(() => Float, {nullable:true})
    reconciliationRequired?: number;
}
