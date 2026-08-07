import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { AppWhereInput } from './app-where.input';
import { Type } from 'class-transformer';
import { AppUpdateWithoutBillingPlansInput } from './app-update-without-billing-plans.input';

@InputType()
export class AppUpdateToOneWithWhereWithoutBillingPlansInput {

    @Field(() => AppWhereInput, {nullable:true})
    @Type(() => AppWhereInput)
    where?: AppWhereInput;

    @Field(() => AppUpdateWithoutBillingPlansInput, {nullable:false})
    @Type(() => AppUpdateWithoutBillingPlansInput)
    data!: AppUpdateWithoutBillingPlansInput;
}
