import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { BillingPlanWhereUniqueInput } from './billing-plan-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueBillingPlanOrThrowArgs {

    @Field(() => BillingPlanWhereUniqueInput, {nullable:false})
    @Type(() => BillingPlanWhereUniqueInput)
    where!: Prisma.AtLeast<BillingPlanWhereUniqueInput, 'id' | 'appId_code'>;
}
