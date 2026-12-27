import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspShiftHandoffRequestHandoffIdRequestIdCompoundUniqueInput {

    @Field(() => String, {nullable:false})
    handoffId!: string;

    @Field(() => String, {nullable:false})
    requestId!: string;
}
