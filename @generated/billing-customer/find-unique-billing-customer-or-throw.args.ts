import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { BillingCustomerWhereUniqueInput } from './billing-customer-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueBillingCustomerOrThrowArgs {

    @Field(() => BillingCustomerWhereUniqueInput, {nullable:false})
    @Type(() => BillingCustomerWhereUniqueInput)
    where!: Prisma.AtLeast<BillingCustomerWhereUniqueInput, 'id' | 'userId' | 'stripeCustomerId'>;
}
