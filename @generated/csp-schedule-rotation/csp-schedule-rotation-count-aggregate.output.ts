import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspScheduleRotationCountAggregate {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    unitId!: number;

    @Field(() => Int, {nullable:false})
    teamId!: number;

    @Field(() => Int, {nullable:false})
    label!: number;

    @Field(() => Int, {nullable:false})
    anchorDate!: number;

    @Field(() => Int, {nullable:false})
    pattern!: number;

    @Field(() => Int, {nullable:false})
    effectiveFrom!: number;

    @Field(() => Int, {nullable:false})
    effectiveTo!: number;

    @Field(() => Int, {nullable:false})
    version!: number;

    @Field(() => Int, {nullable:false})
    _all!: number;
}
