import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class DataAuditFindingCountOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    auditRunId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    profileId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    category?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    severity?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    status?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    ruleCode?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    title?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    description?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    fieldPath?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    expectedValue?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    actualValue?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    evidence?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    recommendation?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    reviewedByUserId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    reviewedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    reviewNote?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;
}
