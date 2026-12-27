import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspAccountabilitySnapshotCountAggregate {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    facilityId!: number;

    @Field(() => Int, {nullable:false})
    capturedAt!: number;

    @Field(() => Int, {nullable:false})
    onGround!: number;

    @Field(() => Int, {nullable:false})
    offGround!: number;

    @Field(() => Int, {nullable:false})
    headcount!: number;

    @Field(() => Int, {nullable:false})
    unverifiedCount!: number;

    @Field(() => Int, {nullable:false})
    reconciliationRequired!: number;

    @Field(() => Int, {nullable:false})
    source!: number;

    @Field(() => Int, {nullable:false})
    metadata!: number;

    @Field(() => Int, {nullable:false})
    _all!: number;
}
