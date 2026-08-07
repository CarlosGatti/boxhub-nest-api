import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';

@InputType()
export class BillingCustomerScalarWhereWithAggregatesInput {

    @Field(() => [BillingCustomerScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<BillingCustomerScalarWhereWithAggregatesInput>;

    @Field(() => [BillingCustomerScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<BillingCustomerScalarWhereWithAggregatesInput>;

    @Field(() => [BillingCustomerScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<BillingCustomerScalarWhereWithAggregatesInput>;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    id?: IntWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    userId?: IntWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    stripeCustomerId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    email?: StringWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    updatedAt?: DateTimeWithAggregatesFilter;
}
