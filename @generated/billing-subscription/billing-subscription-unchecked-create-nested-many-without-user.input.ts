import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingSubscriptionCreateWithoutUserInput } from './billing-subscription-create-without-user.input';
import { Type } from 'class-transformer';
import { BillingSubscriptionCreateOrConnectWithoutUserInput } from './billing-subscription-create-or-connect-without-user.input';
import { BillingSubscriptionCreateManyUserInputEnvelope } from './billing-subscription-create-many-user-input-envelope.input';
import { Prisma } from '@prisma/client';
import { BillingSubscriptionWhereUniqueInput } from './billing-subscription-where-unique.input';

@InputType()
export class BillingSubscriptionUncheckedCreateNestedManyWithoutUserInput {

    @Field(() => [BillingSubscriptionCreateWithoutUserInput], {nullable:true})
    @Type(() => BillingSubscriptionCreateWithoutUserInput)
    create?: Array<BillingSubscriptionCreateWithoutUserInput>;

    @Field(() => [BillingSubscriptionCreateOrConnectWithoutUserInput], {nullable:true})
    @Type(() => BillingSubscriptionCreateOrConnectWithoutUserInput)
    connectOrCreate?: Array<BillingSubscriptionCreateOrConnectWithoutUserInput>;

    @Field(() => BillingSubscriptionCreateManyUserInputEnvelope, {nullable:true})
    @Type(() => BillingSubscriptionCreateManyUserInputEnvelope)
    createMany?: BillingSubscriptionCreateManyUserInputEnvelope;

    @Field(() => [BillingSubscriptionWhereUniqueInput], {nullable:true})
    @Type(() => BillingSubscriptionWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<BillingSubscriptionWhereUniqueInput, 'id' | 'externalSubscriptionId' | 'userId_appId'>>;
}
