import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { UserUpdateOneRequiredWithoutBillingCustomerNestedInput } from '../user/user-update-one-required-without-billing-customer-nested.input';
import { Type } from 'class-transformer';

@InputType()
export class BillingCustomerUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    stripeCustomerId?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    email?: StringFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => UserUpdateOneRequiredWithoutBillingCustomerNestedInput, {nullable:true})
    @Type(() => UserUpdateOneRequiredWithoutBillingCustomerNestedInput)
    user?: UserUpdateOneRequiredWithoutBillingCustomerNestedInput;
}
