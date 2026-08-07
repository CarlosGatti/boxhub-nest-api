import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { BillingPlanUpdateInput } from './billing-plan-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { BillingPlanWhereUniqueInput } from './billing-plan-where-unique.input';

@ArgsType()
export class UpdateOneBillingPlanArgs {

    @Field(() => BillingPlanUpdateInput, {nullable:false})
    @Type(() => BillingPlanUpdateInput)
    data!: BillingPlanUpdateInput;

    @Field(() => BillingPlanWhereUniqueInput, {nullable:false})
    @Type(() => BillingPlanWhereUniqueInput)
    where!: Prisma.AtLeast<BillingPlanWhereUniqueInput, 'id' | 'appId_code'>;
}
