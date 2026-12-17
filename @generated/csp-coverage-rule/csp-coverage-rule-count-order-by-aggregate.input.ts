import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class CspCoverageRuleCountOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    unitId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    postId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    shiftTemplateId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    weekday?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    requiredCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    effectiveFrom?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    effectiveTo?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    needsReview?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    version?: keyof typeof SortOrder;
}
