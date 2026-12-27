import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspShiftHandoffRequestCountAggregate {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    handoffId!: number;

    @Field(() => Int, {nullable:false})
    requestId!: number;

    @Field(() => Int, {nullable:false})
    _all!: number;
}
