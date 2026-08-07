import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { BillingPlanWhereUniqueInput } from './billing-plan-where-unique.input';
import { Type } from 'class-transformer';
import { BillingPlanUpdateWithoutAppInput } from './billing-plan-update-without-app.input';

@InputType()
export class BillingPlanUpdateWithWhereUniqueWithoutAppInput {

    @Field(() => BillingPlanWhereUniqueInput, {nullable:false})
    @Type(() => BillingPlanWhereUniqueInput)
    where!: Prisma.AtLeast<BillingPlanWhereUniqueInput, 'id' | 'appId_code'>;

    @Field(() => BillingPlanUpdateWithoutAppInput, {nullable:false})
    @Type(() => BillingPlanUpdateWithoutAppInput)
    data!: BillingPlanUpdateWithoutAppInput;
}
