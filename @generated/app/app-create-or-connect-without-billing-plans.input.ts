import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { AppWhereUniqueInput } from './app-where-unique.input';
import { Type } from 'class-transformer';
import { AppCreateWithoutBillingPlansInput } from './app-create-without-billing-plans.input';

@InputType()
export class AppCreateOrConnectWithoutBillingPlansInput {

    @Field(() => AppWhereUniqueInput, {nullable:false})
    @Type(() => AppWhereUniqueInput)
    where!: Prisma.AtLeast<AppWhereUniqueInput, 'id' | 'code'>;

    @Field(() => AppCreateWithoutBillingPlansInput, {nullable:false})
    @Type(() => AppCreateWithoutBillingPlansInput)
    create!: AppCreateWithoutBillingPlansInput;
}
