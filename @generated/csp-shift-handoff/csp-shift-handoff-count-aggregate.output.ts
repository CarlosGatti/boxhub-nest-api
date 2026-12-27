import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspShiftHandoffCountAggregate {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    facilityId!: number;

    @Field(() => Int, {nullable:false})
    fromShiftCode!: number;

    @Field(() => Int, {nullable:false})
    toShiftCode!: number;

    @Field(() => Int, {nullable:false})
    handoffAt!: number;

    @Field(() => Int, {nullable:false})
    acknowledgedByUserId!: number;

    @Field(() => Int, {nullable:false})
    acknowledgedAt!: number;

    @Field(() => Int, {nullable:false})
    note!: number;

    @Field(() => Int, {nullable:false})
    _all!: number;
}
