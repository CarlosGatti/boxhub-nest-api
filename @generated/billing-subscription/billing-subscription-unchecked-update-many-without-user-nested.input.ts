import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingSubscriptionCreateWithoutUserInput } from './billing-subscription-create-without-user.input';
import { Type } from 'class-transformer';
import { BillingSubscriptionCreateOrConnectWithoutUserInput } from './billing-subscription-create-or-connect-without-user.input';
import { BillingSubscriptionUpsertWithWhereUniqueWithoutUserInput } from './billing-subscription-upsert-with-where-unique-without-user.input';
import { BillingSubscriptionCreateManyUserInputEnvelope } from './billing-subscription-create-many-user-input-envelope.input';
import { Prisma } from '@prisma/client';
import { BillingSubscriptionWhereUniqueInput } from './billing-subscription-where-unique.input';
import { BillingSubscriptionUpdateWithWhereUniqueWithoutUserInput } from './billing-subscription-update-with-where-unique-without-user.input';
import { BillingSubscriptionUpdateManyWithWhereWithoutUserInput } from './billing-subscription-update-many-with-where-without-user.input';
import { BillingSubscriptionScalarWhereInput } from './billing-subscription-scalar-where.input';

@InputType()
export class BillingSubscriptionUncheckedUpdateManyWithoutUserNestedInput {

    @Field(() => [BillingSubscriptionCreateWithoutUserInput], {nullable:true})
    @Type(() => BillingSubscriptionCreateWithoutUserInput)
    create?: Array<BillingSubscriptionCreateWithoutUserInput>;

    @Field(() => [BillingSubscriptionCreateOrConnectWithoutUserInput], {nullable:true})
    @Type(() => BillingSubscriptionCreateOrConnectWithoutUserInput)
    connectOrCreate?: Array<BillingSubscriptionCreateOrConnectWithoutUserInput>;

    @Field(() => [BillingSubscriptionUpsertWithWhereUniqueWithoutUserInput], {nullable:true})
    @Type(() => BillingSubscriptionUpsertWithWhereUniqueWithoutUserInput)
    upsert?: Array<BillingSubscriptionUpsertWithWhereUniqueWithoutUserInput>;

    @Field(() => BillingSubscriptionCreateManyUserInputEnvelope, {nullable:true})
    @Type(() => BillingSubscriptionCreateManyUserInputEnvelope)
    createMany?: BillingSubscriptionCreateManyUserInputEnvelope;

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

    @Field(() => [BillingSubscriptionUpdateWithWhereUniqueWithoutUserInput], {nullable:true})
    @Type(() => BillingSubscriptionUpdateWithWhereUniqueWithoutUserInput)
    update?: Array<BillingSubscriptionUpdateWithWhereUniqueWithoutUserInput>;

    @Field(() => [BillingSubscriptionUpdateManyWithWhereWithoutUserInput], {nullable:true})
    @Type(() => BillingSubscriptionUpdateManyWithWhereWithoutUserInput)
    updateMany?: Array<BillingSubscriptionUpdateManyWithWhereWithoutUserInput>;

    @Field(() => [BillingSubscriptionScalarWhereInput], {nullable:true})
    @Type(() => BillingSubscriptionScalarWhereInput)
    deleteMany?: Array<BillingSubscriptionScalarWhereInput>;
}
