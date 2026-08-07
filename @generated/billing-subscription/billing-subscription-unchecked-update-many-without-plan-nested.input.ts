import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingSubscriptionCreateWithoutPlanInput } from './billing-subscription-create-without-plan.input';
import { Type } from 'class-transformer';
import { BillingSubscriptionCreateOrConnectWithoutPlanInput } from './billing-subscription-create-or-connect-without-plan.input';
import { BillingSubscriptionUpsertWithWhereUniqueWithoutPlanInput } from './billing-subscription-upsert-with-where-unique-without-plan.input';
import { BillingSubscriptionCreateManyPlanInputEnvelope } from './billing-subscription-create-many-plan-input-envelope.input';
import { Prisma } from '@prisma/client';
import { BillingSubscriptionWhereUniqueInput } from './billing-subscription-where-unique.input';
import { BillingSubscriptionUpdateWithWhereUniqueWithoutPlanInput } from './billing-subscription-update-with-where-unique-without-plan.input';
import { BillingSubscriptionUpdateManyWithWhereWithoutPlanInput } from './billing-subscription-update-many-with-where-without-plan.input';
import { BillingSubscriptionScalarWhereInput } from './billing-subscription-scalar-where.input';

@InputType()
export class BillingSubscriptionUncheckedUpdateManyWithoutPlanNestedInput {

    @Field(() => [BillingSubscriptionCreateWithoutPlanInput], {nullable:true})
    @Type(() => BillingSubscriptionCreateWithoutPlanInput)
    create?: Array<BillingSubscriptionCreateWithoutPlanInput>;

    @Field(() => [BillingSubscriptionCreateOrConnectWithoutPlanInput], {nullable:true})
    @Type(() => BillingSubscriptionCreateOrConnectWithoutPlanInput)
    connectOrCreate?: Array<BillingSubscriptionCreateOrConnectWithoutPlanInput>;

    @Field(() => [BillingSubscriptionUpsertWithWhereUniqueWithoutPlanInput], {nullable:true})
    @Type(() => BillingSubscriptionUpsertWithWhereUniqueWithoutPlanInput)
    upsert?: Array<BillingSubscriptionUpsertWithWhereUniqueWithoutPlanInput>;

    @Field(() => BillingSubscriptionCreateManyPlanInputEnvelope, {nullable:true})
    @Type(() => BillingSubscriptionCreateManyPlanInputEnvelope)
    createMany?: BillingSubscriptionCreateManyPlanInputEnvelope;

    @Field(() => [BillingSubscriptionWhereUniqueInput], {nullable:true})
    @Type(() => BillingSubscriptionWhereUniqueInput)
    set?: Array<Prisma.AtLeast<BillingSubscriptionWhereUniqueInput, 'id' | 'externalSubscriptionId' | 'userId_appId'>>;

    @Field(() => [BillingSubscriptionWhereUniqueInput], {nullable:true})
    @Type(() => BillingSubscriptionWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<BillingSubscriptionWhereUniqueInput, 'id' | 'externalSubscriptionId' | 'userId_appId'>>;

    @Field(() => [BillingSubscriptionWhereUniqueInput], {nullable:true})
    @Type(() => BillingSubscriptionWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<BillingSubscriptionWhereUniqueInput, 'id' | 'externalSubscriptionId' | 'userId_appId'>>;

    @Field(() => [BillingSubscriptionWhereUniqueInput], {nullable:true})
    @Type(() => BillingSubscriptionWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<BillingSubscriptionWhereUniqueInput, 'id' | 'externalSubscriptionId' | 'userId_appId'>>;

    @Field(() => [BillingSubscriptionUpdateWithWhereUniqueWithoutPlanInput], {nullable:true})
    @Type(() => BillingSubscriptionUpdateWithWhereUniqueWithoutPlanInput)
    update?: Array<BillingSubscriptionUpdateWithWhereUniqueWithoutPlanInput>;

    @Field(() => [BillingSubscriptionUpdateManyWithWhereWithoutPlanInput], {nullable:true})
    @Type(() => BillingSubscriptionUpdateManyWithWhereWithoutPlanInput)
    updateMany?: Array<BillingSubscriptionUpdateManyWithWhereWithoutPlanInput>;

    @Field(() => [BillingSubscriptionScalarWhereInput], {nullable:true})
    @Type(() => BillingSubscriptionScalarWhereInput)
    deleteMany?: Array<BillingSubscriptionScalarWhereInput>;
}
