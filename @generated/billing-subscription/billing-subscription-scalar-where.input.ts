import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFilter } from '../prisma/int-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { EnumBillingProviderFilter } from '../prisma/enum-billing-provider-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumBillingSubscriptionStatusFilter } from '../prisma/enum-billing-subscription-status-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { JsonNullableFilter } from '../prisma/json-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';

@InputType()
export class BillingSubscriptionScalarWhereInput {

    @Field(() => [BillingSubscriptionScalarWhereInput], {nullable:true})
    AND?: Array<BillingSubscriptionScalarWhereInput>;

    @Field(() => [BillingSubscriptionScalarWhereInput], {nullable:true})
    OR?: Array<BillingSubscriptionScalarWhereInput>;

    @Field(() => [BillingSubscriptionScalarWhereInput], {nullable:true})
    NOT?: Array<BillingSubscriptionScalarWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    id?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    userId?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    appId?: IntFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    planId?: IntNullableFilter;

    @Field(() => EnumBillingProviderFilter, {nullable:true})
    provider?: EnumBillingProviderFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    externalCustomerId?: StringNullableFilter;

    @Field(() => StringFilter, {nullable:true})
    externalSubscriptionId?: StringFilter;

    @Field(() => EnumBillingSubscriptionStatusFilter, {nullable:true})
    status?: EnumBillingSubscriptionStatusFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    currentPeriodStart?: DateTimeNullableFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    currentPeriodEnd?: DateTimeNullableFilter;

    @Field(() => BoolFilter, {nullable:true})
    cancelAtPeriodEnd?: BoolFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    canceledAt?: DateTimeNullableFilter;

    @Field(() => JsonNullableFilter, {nullable:true})
    metadata?: JsonNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;
}
