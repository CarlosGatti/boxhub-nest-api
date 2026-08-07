import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFilter } from '../prisma/int-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';

@InputType()
export class BillingPlanScalarWhereInput {

    @Field(() => [BillingPlanScalarWhereInput], {nullable:true})
    AND?: Array<BillingPlanScalarWhereInput>;

    @Field(() => [BillingPlanScalarWhereInput], {nullable:true})
    OR?: Array<BillingPlanScalarWhereInput>;

    @Field(() => [BillingPlanScalarWhereInput], {nullable:true})
    NOT?: Array<BillingPlanScalarWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    id?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    appId?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    code?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    name?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    description?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    stripePriceId?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    stripeProductId?: StringNullableFilter;

    @Field(() => StringFilter, {nullable:true})
    interval?: StringFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    amountCents?: IntNullableFilter;

    @Field(() => StringFilter, {nullable:true})
    currency?: StringFilter;

    @Field(() => BoolFilter, {nullable:true})
    active?: BoolFilter;

    @Field(() => IntFilter, {nullable:true})
    sortOrder?: IntFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;
}
