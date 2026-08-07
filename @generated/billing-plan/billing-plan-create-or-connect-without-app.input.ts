import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { BillingPlanWhereUniqueInput } from './billing-plan-where-unique.input';
import { Type } from 'class-transformer';
import { BillingPlanCreateWithoutAppInput } from './billing-plan-create-without-app.input';

@InputType()
export class BillingPlanCreateOrConnectWithoutAppInput {

    @Field(() => BillingPlanWhereUniqueInput, {nullable:false})
    @Type(() => BillingPlanWhereUniqueInput)
    where!: Prisma.AtLeast<BillingPlanWhereUniqueInput, 'id' | 'appId_code'>;

    @Field(() => BillingPlanCreateWithoutAppInput, {nullable:false})
    @Type(() => BillingPlanCreateWithoutAppInput)
    create!: BillingPlanCreateWithoutAppInput;
}
