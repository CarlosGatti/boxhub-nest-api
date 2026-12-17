import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspCoverageRuleCountAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    unitId?: true;

    @Field(() => Boolean, {nullable:true})
    postId?: true;

    @Field(() => Boolean, {nullable:true})
    shiftTemplateId?: true;

    @Field(() => Boolean, {nullable:true})
    weekday?: true;

    @Field(() => Boolean, {nullable:true})
    requiredCount?: true;

    @Field(() => Boolean, {nullable:true})
    effectiveFrom?: true;

    @Field(() => Boolean, {nullable:true})
    effectiveTo?: true;

    @Field(() => Boolean, {nullable:true})
    needsReview?: true;

    @Field(() => Boolean, {nullable:true})
    version?: true;

    @Field(() => Boolean, {nullable:true})
    _all?: true;
}
