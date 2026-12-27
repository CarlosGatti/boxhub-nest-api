import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspAccountabilitySnapshotSumAggregate {

    @Field(() => Int, {nullable:true})
    onGround?: number;

    @Field(() => Int, {nullable:true})
    offGround?: number;

    @Field(() => Int, {nullable:true})
    headcount?: number;

    @Field(() => Int, {nullable:true})
    unverifiedCount?: number;

    @Field(() => Int, {nullable:true})
    reconciliationRequired?: number;
}
