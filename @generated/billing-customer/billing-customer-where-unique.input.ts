import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { BillingCustomerWhereInput } from './billing-customer-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { UserRelationFilter } from '../user/user-relation-filter.input';
import { Type } from 'class-transformer';

@InputType()
export class BillingCustomerWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => Int, {nullable:true})
    userId?: number;

    @Field(() => String, {nullable:true})
    stripeCustomerId?: string;

    @Field(() => [BillingCustomerWhereInput], {nullable:true})
    AND?: Array<BillingCustomerWhereInput>;

    @Field(() => [BillingCustomerWhereInput], {nullable:true})
    OR?: Array<BillingCustomerWhereInput>;

    @Field(() => [BillingCustomerWhereInput], {nullable:true})
    NOT?: Array<BillingCustomerWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    email?: StringFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => UserRelationFilter, {nullable:true})
    @Type(() => UserRelationFilter)
    user?: UserRelationFilter;
}
