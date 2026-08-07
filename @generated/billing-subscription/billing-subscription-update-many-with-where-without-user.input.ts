import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingSubscriptionScalarWhereInput } from './billing-subscription-scalar-where.input';
import { Type } from 'class-transformer';
import { BillingSubscriptionUpdateManyMutationInput } from './billing-subscription-update-many-mutation.input';

@InputType()
export class BillingSubscriptionUpdateManyWithWhereWithoutUserInput {

    @Field(() => BillingSubscriptionScalarWhereInput, {nullable:false})
    @Type(() => BillingSubscriptionScalarWhereInput)
    where!: BillingSubscriptionScalarWhereInput;

    @Field(() => BillingSubscriptionUpdateManyMutationInput, {nullable:false})
    @Type(() => BillingSubscriptionUpdateManyMutationInput)
    data!: BillingSubscriptionUpdateManyMutationInput;
}
