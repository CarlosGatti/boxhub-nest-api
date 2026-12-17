import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspCoverageRuleMaxAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    unitId?: string;

    @Field(() => String, {nullable:true})
    postId?: string;

    @Field(() => String, {nullable:true})
    shiftTemplateId?: string;

    @Field(() => Int, {nullable:true})
    weekday?: number;

    @Field(() => Int, {nullable:true})
    requiredCount?: number;

    @Field(() => Date, {nullable:true})
    effectiveFrom?: Date | string;

    @Field(() => Date, {nullable:true})
    effectiveTo?: Date | string;

    @Field(() => Boolean, {nullable:true})
    needsReview?: boolean;

    @Field(() => Int, {nullable:true})
    version?: number;
}
