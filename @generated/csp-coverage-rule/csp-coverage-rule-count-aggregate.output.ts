import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspCoverageRuleCountAggregate {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    unitId!: number;

    @Field(() => Int, {nullable:false})
    postId!: number;

    @Field(() => Int, {nullable:false})
    shiftTemplateId!: number;

    @Field(() => Int, {nullable:false})
    weekday!: number;

    @Field(() => Int, {nullable:false})
    requiredCount!: number;

    @Field(() => Int, {nullable:false})
    effectiveFrom!: number;

    @Field(() => Int, {nullable:false})
    effectiveTo!: number;

    @Field(() => Int, {nullable:false})
    needsReview!: number;

    @Field(() => Int, {nullable:false})
    version!: number;

    @Field(() => Int, {nullable:false})
    _all!: number;
}
