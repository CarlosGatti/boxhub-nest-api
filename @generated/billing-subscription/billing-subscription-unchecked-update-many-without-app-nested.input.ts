import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingSubscriptionCreateWithoutAppInput } from './billing-subscription-create-without-app.input';
import { Type } from 'class-transformer';
import { BillingSubscriptionCreateOrConnectWithoutAppInput } from './billing-subscription-create-or-connect-without-app.input';
import { BillingSubscriptionUpsertWithWhereUniqueWithoutAppInput } from './billing-subscription-upsert-with-where-unique-without-app.input';
import { BillingSubscriptionCreateManyAppInputEnvelope } from './billing-subscription-create-many-app-input-envelope.input';
import { Prisma } from '@prisma/client';
import { BillingSubscriptionWhereUniqueInput } from './billing-subscription-where-unique.input';
import { BillingSubscriptionUpdateWithWhereUniqueWithoutAppInput } from './billing-subscription-update-with-where-unique-without-app.input';
import { BillingSubscriptionUpdateManyWithWhereWithoutAppInput } from './billing-subscription-update-many-with-where-without-app.input';
import { BillingSubscriptionScalarWhereInput } from './billing-subscription-scalar-where.input';

@InputType()
export class BillingSubscriptionUncheckedUpdateManyWithoutAppNestedInput {

    @Field(() => [BillingSubscriptionCreateWithoutAppInput], {nullable:true})
    @Type(() => BillingSubscriptionCreateWithoutAppInput)
    create?: Array<BillingSubscriptionCreateWithoutAppInput>;

    @Field(() => [BillingSubscriptionCreateOrConnectWithoutAppInput], {nullable:true})
    @Type(() => BillingSubscriptionCreateOrConnectWithoutAppInput)
    connectOrCreate?: Array<BillingSubscriptionCreateOrConnectWithoutAppInput>;

    @Field(() => [BillingSubscriptionUpsertWithWhereUniqueWithoutAppInput], {nullable:true})
    @Type(() => BillingSubscriptionUpsertWithWhereUniqueWithoutAppInput)
    upsert?: Array<BillingSubscriptionUpsertWithWhereUniqueWithoutAppInput>;

    @Field(() => BillingSubscriptionCreateManyAppInputEnvelope, {nullable:true})
    @Type(() => BillingSubscriptionCreateManyAppInputEnvelope)
    createMany?: BillingSubscriptionCreateManyAppInputEnvelope;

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

    @Field(() => [BillingSubscriptionUpdateWithWhereUniqueWithoutAppInput], {nullable:true})
    @Type(() => BillingSubscriptionUpdateWithWhereUniqueWithoutAppInput)
    update?: Array<BillingSubscriptionUpdateWithWhereUniqueWithoutAppInput>;

    @Field(() => [BillingSubscriptionUpdateManyWithWhereWithoutAppInput], {nullable:true})
    @Type(() => BillingSubscriptionUpdateManyWithWhereWithoutAppInput)
    updateMany?: Array<BillingSubscriptionUpdateManyWithWhereWithoutAppInput>;

    @Field(() => [BillingSubscriptionScalarWhereInput], {nullable:true})
    @Type(() => BillingSubscriptionScalarWhereInput)
    deleteMany?: Array<BillingSubscriptionScalarWhereInput>;
}
