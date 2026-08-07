import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { BillingSubscriptionWhereUniqueInput } from './billing-subscription-where-unique.input';
import { Type } from 'class-transformer';
import { BillingSubscriptionCreateWithoutUserInput } from './billing-subscription-create-without-user.input';

@InputType()
export class BillingSubscriptionCreateOrConnectWithoutUserInput {

    @Field(() => BillingSubscriptionWhereUniqueInput, {nullable:false})
    @Type(() => BillingSubscriptionWhereUniqueInput)
    where!: Prisma.AtLeast<BillingSubscriptionWhereUniqueInput, 'id' | 'externalSubscriptionId' | 'userId_appId'>;

    @Field(() => BillingSubscriptionCreateWithoutUserInput, {nullable:false})
    @Type(() => BillingSubscriptionCreateWithoutUserInput)
    create!: BillingSubscriptionCreateWithoutUserInput;
}
