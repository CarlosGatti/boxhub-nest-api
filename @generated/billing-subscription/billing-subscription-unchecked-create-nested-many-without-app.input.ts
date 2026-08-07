import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingSubscriptionCreateWithoutAppInput } from './billing-subscription-create-without-app.input';
import { Type } from 'class-transformer';
import { BillingSubscriptionCreateOrConnectWithoutAppInput } from './billing-subscription-create-or-connect-without-app.input';
import { BillingSubscriptionCreateManyAppInputEnvelope } from './billing-subscription-create-many-app-input-envelope.input';
import { Prisma } from '@prisma/client';
import { BillingSubscriptionWhereUniqueInput } from './billing-subscription-where-unique.input';

@InputType()
export class BillingSubscriptionUncheckedCreateNestedManyWithoutAppInput {

    @Field(() => [BillingSubscriptionCreateWithoutAppInput], {nullable:true})
    @Type(() => BillingSubscriptionCreateWithoutAppInput)
    create?: Array<BillingSubscriptionCreateWithoutAppInput>;

    @Field(() => [BillingSubscriptionCreateOrConnectWithoutAppInput], {nullable:true})
    @Type(() => BillingSubscriptionCreateOrConnectWithoutAppInput)
    connectOrCreate?: Array<BillingSubscriptionCreateOrConnectWithoutAppInput>;

    @Field(() => BillingSubscriptionCreateManyAppInputEnvelope, {nullable:true})
    @Type(() => BillingSubscriptionCreateManyAppInputEnvelope)
    createMany?: BillingSubscriptionCreateManyAppInputEnvelope;

    @Field(() => [BillingSubscriptionWhereUniqueInput], {nullable:true})
    @Type(() => BillingSubscriptionWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<BillingSubscriptionWhereUniqueInput, 'id' | 'externalSubscriptionId' | 'userId_appId'>>;
}
