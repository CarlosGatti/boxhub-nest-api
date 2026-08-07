import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { AppCreateWithoutBillingPlansInput } from './app-create-without-billing-plans.input';
import { Type } from 'class-transformer';
import { AppCreateOrConnectWithoutBillingPlansInput } from './app-create-or-connect-without-billing-plans.input';
import { Prisma } from '@prisma/client';
import { AppWhereUniqueInput } from './app-where-unique.input';

@InputType()
export class AppCreateNestedOneWithoutBillingPlansInput {

    @Field(() => AppCreateWithoutBillingPlansInput, {nullable:true})
    @Type(() => AppCreateWithoutBillingPlansInput)
    create?: AppCreateWithoutBillingPlansInput;

    @Field(() => AppCreateOrConnectWithoutBillingPlansInput, {nullable:true})
    @Type(() => AppCreateOrConnectWithoutBillingPlansInput)
    connectOrCreate?: AppCreateOrConnectWithoutBillingPlansInput;

    @Field(() => AppWhereUniqueInput, {nullable:true})
    @Type(() => AppWhereUniqueInput)
    connect?: Prisma.AtLeast<AppWhereUniqueInput, 'id' | 'code'>;
}
