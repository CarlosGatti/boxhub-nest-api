import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { BillingPlanWhereUniqueInput } from './billing-plan-where-unique.input';
import { Type } from 'class-transformer';
import { BillingPlanCreateInput } from './billing-plan-create.input';
import { BillingPlanUpdateInput } from './billing-plan-update.input';

@ArgsType()
export class UpsertOneBillingPlanArgs {

    @Field(() => BillingPlanWhereUniqueInput, {nullable:false})
    @Type(() => BillingPlanWhereUniqueInput)
    where!: Prisma.AtLeast<BillingPlanWhereUniqueInput, 'id' | 'appId_code'>;

    @Field(() => BillingPlanCreateInput, {nullable:false})
    @Type(() => BillingPlanCreateInput)
    create!: BillingPlanCreateInput;

    @Field(() => BillingPlanUpdateInput, {nullable:false})
    @Type(() => BillingPlanUpdateInput)
    update!: BillingPlanUpdateInput;
}
