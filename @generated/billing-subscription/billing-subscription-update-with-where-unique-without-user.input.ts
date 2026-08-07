import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { BillingSubscriptionWhereUniqueInput } from './billing-subscription-where-unique.input';
import { Type } from 'class-transformer';
import { BillingSubscriptionUpdateWithoutUserInput } from './billing-subscription-update-without-user.input';

@InputType()
export class BillingSubscriptionUpdateWithWhereUniqueWithoutUserInput {

    @Field(() => BillingSubscriptionWhereUniqueInput, {nullable:false})
    @Type(() => BillingSubscriptionWhereUniqueInput)
    where!: Prisma.AtLeast<BillingSubscriptionWhereUniqueInput, 'id' | 'externalSubscriptionId' | 'userId_appId'>;

    @Field(() => BillingSubscriptionUpdateWithoutUserInput, {nullable:false})
    @Type(() => BillingSubscriptionUpdateWithoutUserInput)
    data!: BillingSubscriptionUpdateWithoutUserInput;
}
