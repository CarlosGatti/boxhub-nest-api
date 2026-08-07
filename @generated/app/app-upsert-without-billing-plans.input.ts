import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { AppUpdateWithoutBillingPlansInput } from './app-update-without-billing-plans.input';
import { Type } from 'class-transformer';
import { AppCreateWithoutBillingPlansInput } from './app-create-without-billing-plans.input';
import { AppWhereInput } from './app-where.input';

@InputType()
export class AppUpsertWithoutBillingPlansInput {

    @Field(() => AppUpdateWithoutBillingPlansInput, {nullable:false})
    @Type(() => AppUpdateWithoutBillingPlansInput)
    update!: AppUpdateWithoutBillingPlansInput;

    @Field(() => AppCreateWithoutBillingPlansInput, {nullable:false})
    @Type(() => AppCreateWithoutBillingPlansInput)
    create!: AppCreateWithoutBillingPlansInput;

    @Field(() => AppWhereInput, {nullable:true})
    @Type(() => AppWhereInput)
    where?: AppWhereInput;
}
