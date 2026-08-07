import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { BillingCustomerWhereInput } from './billing-customer-where.input';
import { Type } from 'class-transformer';
import { BillingCustomerOrderByWithRelationInput } from './billing-customer-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { BillingCustomerWhereUniqueInput } from './billing-customer-where-unique.input';
import { Int } from '@nestjs/graphql';
import { BillingCustomerScalarFieldEnum } from './billing-customer-scalar-field.enum';

@ArgsType()
export class FindFirstBillingCustomerOrThrowArgs {

    @Field(() => BillingCustomerWhereInput, {nullable:true})
    @Type(() => BillingCustomerWhereInput)
    where?: BillingCustomerWhereInput;

    @Field(() => [BillingCustomerOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<BillingCustomerOrderByWithRelationInput>;

    @Field(() => BillingCustomerWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<BillingCustomerWhereUniqueInput, 'id' | 'userId' | 'stripeCustomerId'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [BillingCustomerScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof BillingCustomerScalarFieldEnum>;
}
