import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { BillingSubscriptionWhereInput } from './billing-subscription-where.input';
import { Type } from 'class-transformer';
import { BillingSubscriptionOrderByWithRelationInput } from './billing-subscription-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { BillingSubscriptionWhereUniqueInput } from './billing-subscription-where-unique.input';
import { Int } from '@nestjs/graphql';
import { BillingSubscriptionScalarFieldEnum } from './billing-subscription-scalar-field.enum';

@ArgsType()
export class FindFirstBillingSubscriptionOrThrowArgs {

    @Field(() => BillingSubscriptionWhereInput, {nullable:true})
    @Type(() => BillingSubscriptionWhereInput)
    where?: BillingSubscriptionWhereInput;

    @Field(() => [BillingSubscriptionOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<BillingSubscriptionOrderByWithRelationInput>;

    @Field(() => BillingSubscriptionWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<BillingSubscriptionWhereUniqueInput, 'id' | 'externalSubscriptionId' | 'userId_appId'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [BillingSubscriptionScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof BillingSubscriptionScalarFieldEnum>;
}
