import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingPlanCreateWithoutAppInput } from './billing-plan-create-without-app.input';
import { Type } from 'class-transformer';
import { BillingPlanCreateOrConnectWithoutAppInput } from './billing-plan-create-or-connect-without-app.input';
import { BillingPlanUpsertWithWhereUniqueWithoutAppInput } from './billing-plan-upsert-with-where-unique-without-app.input';
import { BillingPlanCreateManyAppInputEnvelope } from './billing-plan-create-many-app-input-envelope.input';
import { Prisma } from '@prisma/client';
import { BillingPlanWhereUniqueInput } from './billing-plan-where-unique.input';
import { BillingPlanUpdateWithWhereUniqueWithoutAppInput } from './billing-plan-update-with-where-unique-without-app.input';
import { BillingPlanUpdateManyWithWhereWithoutAppInput } from './billing-plan-update-many-with-where-without-app.input';
import { BillingPlanScalarWhereInput } from './billing-plan-scalar-where.input';

@InputType()
export class BillingPlanUncheckedUpdateManyWithoutAppNestedInput {

    @Field(() => [BillingPlanCreateWithoutAppInput], {nullable:true})
    @Type(() => BillingPlanCreateWithoutAppInput)
    create?: Array<BillingPlanCreateWithoutAppInput>;

    @Field(() => [BillingPlanCreateOrConnectWithoutAppInput], {nullable:true})
    @Type(() => BillingPlanCreateOrConnectWithoutAppInput)
    connectOrCreate?: Array<BillingPlanCreateOrConnectWithoutAppInput>;

    @Field(() => [BillingPlanUpsertWithWhereUniqueWithoutAppInput], {nullable:true})
    @Type(() => BillingPlanUpsertWithWhereUniqueWithoutAppInput)
    upsert?: Array<BillingPlanUpsertWithWhereUniqueWithoutAppInput>;

    @Field(() => BillingPlanCreateManyAppInputEnvelope, {nullable:true})
    @Type(() => BillingPlanCreateManyAppInputEnvelope)
    createMany?: BillingPlanCreateManyAppInputEnvelope;

    @Field(() => [BillingPlanWhereUniqueInput], {nullable:true})
    @Type(() => BillingPlanWhereUniqueInput)
    set?: Array<Prisma.AtLeast<BillingPlanWhereUniqueInput, 'id' | 'appId_code'>>;

    @Field(() => [BillingPlanWhereUniqueInput], {nullable:true})
    @Type(() => BillingPlanWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<BillingPlanWhereUniqueInput, 'id' | 'appId_code'>>;

    @Field(() => [BillingPlanWhereUniqueInput], {nullable:true})
    @Type(() => BillingPlanWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<BillingPlanWhereUniqueInput, 'id' | 'appId_code'>>;

    @Field(() => [BillingPlanWhereUniqueInput], {nullable:true})
    @Type(() => BillingPlanWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<BillingPlanWhereUniqueInput, 'id' | 'appId_code'>>;

    @Field(() => [BillingPlanUpdateWithWhereUniqueWithoutAppInput], {nullable:true})
    @Type(() => BillingPlanUpdateWithWhereUniqueWithoutAppInput)
    update?: Array<BillingPlanUpdateWithWhereUniqueWithoutAppInput>;

    @Field(() => [BillingPlanUpdateManyWithWhereWithoutAppInput], {nullable:true})
    @Type(() => BillingPlanUpdateManyWithWhereWithoutAppInput)
    updateMany?: Array<BillingPlanUpdateManyWithWhereWithoutAppInput>;

    @Field(() => [BillingPlanScalarWhereInput], {nullable:true})
    @Type(() => BillingPlanScalarWhereInput)
    deleteMany?: Array<BillingPlanScalarWhereInput>;
}
