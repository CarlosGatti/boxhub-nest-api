import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { IntNullableWithAggregatesFilter } from '../prisma/int-nullable-with-aggregates-filter.input';
import { EnumBillingProviderWithAggregatesFilter } from '../prisma/enum-billing-provider-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { EnumBillingSubscriptionStatusWithAggregatesFilter } from '../prisma/enum-billing-subscription-status-with-aggregates-filter.input';
import { DateTimeNullableWithAggregatesFilter } from '../prisma/date-time-nullable-with-aggregates-filter.input';
import { BoolWithAggregatesFilter } from '../prisma/bool-with-aggregates-filter.input';
import { JsonNullableWithAggregatesFilter } from '../prisma/json-nullable-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';

@InputType()
export class BillingSubscriptionScalarWhereWithAggregatesInput {

    @Field(() => [BillingSubscriptionScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<BillingSubscriptionScalarWhereWithAggregatesInput>;

    @Field(() => [BillingSubscriptionScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<BillingSubscriptionScalarWhereWithAggregatesInput>;

    @Field(() => [BillingSubscriptionScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<BillingSubscriptionScalarWhereWithAggregatesInput>;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    id?: IntWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    userId?: IntWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    appId?: IntWithAggregatesFilter;

    @Field(() => IntNullableWithAggregatesFilter, {nullable:true})
    planId?: IntNullableWithAggregatesFilter;

    @Field(() => EnumBillingProviderWithAggregatesFilter, {nullable:true})
    provider?: EnumBillingProviderWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    externalCustomerId?: StringNullableWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    externalSubscriptionId?: StringWithAggregatesFilter;

    @Field(() => EnumBillingSubscriptionStatusWithAggregatesFilter, {nullable:true})
    status?: EnumBillingSubscriptionStatusWithAggregatesFilter;

    @Field(() => DateTimeNullableWithAggregatesFilter, {nullable:true})
    currentPeriodStart?: DateTimeNullableWithAggregatesFilter;

    @Field(() => DateTimeNullableWithAggregatesFilter, {nullable:true})
    currentPeriodEnd?: DateTimeNullableWithAggregatesFilter;

    @Field(() => BoolWithAggregatesFilter, {nullable:true})
    cancelAtPeriodEnd?: BoolWithAggregatesFilter;

    @Field(() => DateTimeNullableWithAggregatesFilter, {nullable:true})
    canceledAt?: DateTimeNullableWithAggregatesFilter;

    @Field(() => JsonNullableWithAggregatesFilter, {nullable:true})
    metadata?: JsonNullableWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    updatedAt?: DateTimeWithAggregatesFilter;
}
