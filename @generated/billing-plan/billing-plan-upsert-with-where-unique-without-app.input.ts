import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { BillingPlanWhereUniqueInput } from './billing-plan-where-unique.input';
import { Type } from 'class-transformer';
import { BillingPlanUpdateWithoutAppInput } from './billing-plan-update-without-app.input';
import { BillingPlanCreateWithoutAppInput } from './billing-plan-create-without-app.input';

@InputType()
export class BillingPlanUpsertWithWhereUniqueWithoutAppInput {

    @Field(() => BillingPlanWhereUniqueInput, {nullable:false})
    @Type(() => BillingPlanWhereUniqueInput)
    where!: Prisma.AtLeast<BillingPlanWhereUniqueInput, 'id' | 'appId_code'>;

    @Field(() => BillingPlanUpdateWithoutAppInput, {nullable:false})
    @Type(() => BillingPlanUpdateWithoutAppInput)
    update!: BillingPlanUpdateWithoutAppInput;

    @Field(() => BillingPlanCreateWithoutAppInput, {nullable:false})
    @Type(() => BillingPlanCreateWithoutAppInput)
    create!: BillingPlanCreateWithoutAppInput;
}
