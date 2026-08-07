import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@InputType()
export class BillingPlanAppIdCodeCompoundUniqueInput {

    @Field(() => Int, {nullable:false})
    appId!: number;

    @Field(() => String, {nullable:false})
    code!: string;
}
