import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingPlanCreateWithoutAppInput } from './billing-plan-create-without-app.input';
import { Type } from 'class-transformer';
import { BillingPlanCreateOrConnectWithoutAppInput } from './billing-plan-create-or-connect-without-app.input';
import { BillingPlanCreateManyAppInputEnvelope } from './billing-plan-create-many-app-input-envelope.input';
import { Prisma } from '@prisma/client';
import { BillingPlanWhereUniqueInput } from './billing-plan-where-unique.input';

@InputType()
export class BillingPlanUncheckedCreateNestedManyWithoutAppInput {

    @Field(() => [BillingPlanCreateWithoutAppInput], {nullable:true})
    @Type(() => BillingPlanCreateWithoutAppInput)
    create?: Array<BillingPlanCreateWithoutAppInput>;

    @Field(() => [BillingPlanCreateOrConnectWithoutAppInput], {nullable:true})
    @Type(() => BillingPlanCreateOrConnectWithoutAppInput)
    connectOrCreate?: Array<BillingPlanCreateOrConnectWithoutAppInput>;

    @Field(() => BillingPlanCreateManyAppInputEnvelope, {nullable:true})
    @Type(() => BillingPlanCreateManyAppInputEnvelope)
    createMany?: BillingPlanCreateManyAppInputEnvelope;

    @Field(() => [BillingPlanWhereUniqueInput], {nullable:true})
    @Type(() => BillingPlanWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<BillingPlanWhereUniqueInput, 'id' | 'appId_code'>>;
}
