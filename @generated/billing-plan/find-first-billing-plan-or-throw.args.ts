import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { BillingPlanWhereInput } from './billing-plan-where.input';
import { Type } from 'class-transformer';
import { BillingPlanOrderByWithRelationInput } from './billing-plan-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { BillingPlanWhereUniqueInput } from './billing-plan-where-unique.input';
import { Int } from '@nestjs/graphql';
import { BillingPlanScalarFieldEnum } from './billing-plan-scalar-field.enum';

@ArgsType()
export class FindFirstBillingPlanOrThrowArgs {

    @Field(() => BillingPlanWhereInput, {nullable:true})
    @Type(() => BillingPlanWhereInput)
    where?: BillingPlanWhereInput;

    @Field(() => [BillingPlanOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<BillingPlanOrderByWithRelationInput>;

    @Field(() => BillingPlanWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<BillingPlanWhereUniqueInput, 'id' | 'appId_code'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [BillingPlanScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof BillingPlanScalarFieldEnum>;
}
