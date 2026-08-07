import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { UserOrderByWithRelationInput } from '../user/user-order-by-with-relation.input';
import { Type } from 'class-transformer';
import { AppOrderByWithRelationInput } from '../app/app-order-by-with-relation.input';
import { BillingPlanOrderByWithRelationInput } from '../billing-plan/billing-plan-order-by-with-relation.input';

@InputType()
export class BillingSubscriptionOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    userId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    appId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    planId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    provider?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    externalCustomerId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    externalSubscriptionId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    status?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    currentPeriodStart?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    currentPeriodEnd?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    cancelAtPeriodEnd?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    canceledAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    metadata?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => UserOrderByWithRelationInput, {nullable:true})
    @Type(() => UserOrderByWithRelationInput)
    user?: UserOrderByWithRelationInput;

    @Field(() => AppOrderByWithRelationInput, {nullable:true})
    app?: AppOrderByWithRelationInput;

    @Field(() => BillingPlanOrderByWithRelationInput, {nullable:true})
    plan?: BillingPlanOrderByWithRelationInput;
}
