import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingSubscriptionCreateWithoutPlanInput } from './billing-subscription-create-without-plan.input';
import { Type } from 'class-transformer';
import { BillingSubscriptionCreateOrConnectWithoutPlanInput } from './billing-subscription-create-or-connect-without-plan.input';
import { BillingSubscriptionCreateManyPlanInputEnvelope } from './billing-subscription-create-many-plan-input-envelope.input';
import { Prisma } from '@prisma/client';
import { BillingSubscriptionWhereUniqueInput } from './billing-subscription-where-unique.input';

@InputType()
export class BillingSubscriptionUncheckedCreateNestedManyWithoutPlanInput {

    @Field(() => [BillingSubscriptionCreateWithoutPlanInput], {nullable:true})
    @Type(() => BillingSubscriptionCreateWithoutPlanInput)
    create?: Array<BillingSubscriptionCreateWithoutPlanInput>;

    @Field(() => [BillingSubscriptionCreateOrConnectWithoutPlanInput], {nullable:true})
    @Type(() => BillingSubscriptionCreateOrConnectWithoutPlanInput)
    connectOrCreate?: Array<BillingSubscriptionCreateOrConnectWithoutPlanInput>;

    @Field(() => BillingSubscriptionCreateManyPlanInputEnvelope, {nullable:true})
    @Type(() => BillingSubscriptionCreateManyPlanInputEnvelope)
    createMany?: BillingSubscriptionCreateManyPlanInputEnvelope;

    @Field(() => [BillingSubscriptionWhereUniqueInput], {nullable:true})
    @Type(() => BillingSubscriptionWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<BillingSubscriptionWhereUniqueInput, 'id' | 'externalSubscriptionId' | 'userId_appId'>>;
}
