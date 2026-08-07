import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { BillingSubscriptionWhereUniqueInput } from './billing-subscription-where-unique.input';
import { Type } from 'class-transformer';
import { BillingSubscriptionCreateWithoutAppInput } from './billing-subscription-create-without-app.input';

@InputType()
export class BillingSubscriptionCreateOrConnectWithoutAppInput {

    @Field(() => BillingSubscriptionWhereUniqueInput, {nullable:false})
    @Type(() => BillingSubscriptionWhereUniqueInput)
    where!: Prisma.AtLeast<BillingSubscriptionWhereUniqueInput, 'id' | 'externalSubscriptionId' | 'userId_appId'>;

    @Field(() => BillingSubscriptionCreateWithoutAppInput, {nullable:false})
    @Type(() => BillingSubscriptionCreateWithoutAppInput)
    create!: BillingSubscriptionCreateWithoutAppInput;
}
