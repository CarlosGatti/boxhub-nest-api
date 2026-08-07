import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { EnumBillingProviderFieldUpdateOperationsInput } from '../prisma/enum-billing-provider-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumBillingSubscriptionStatusFieldUpdateOperationsInput } from '../prisma/enum-billing-subscription-status-field-update-operations.input';
import { NullableDateTimeFieldUpdateOperationsInput } from '../prisma/nullable-date-time-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { GraphQLJSON } from 'graphql-type-json';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { UserUpdateOneRequiredWithoutBillingSubscriptionsNestedInput } from '../user/user-update-one-required-without-billing-subscriptions-nested.input';
import { Type } from 'class-transformer';
import { AppUpdateOneRequiredWithoutBillingSubscriptionsNestedInput } from '../app/app-update-one-required-without-billing-subscriptions-nested.input';
import { BillingPlanUpdateOneWithoutSubscriptionsNestedInput } from '../billing-plan/billing-plan-update-one-without-subscriptions-nested.input';

@InputType()
export class BillingSubscriptionUpdateInput {

    @Field(() => EnumBillingProviderFieldUpdateOperationsInput, {nullable:true})
    provider?: EnumBillingProviderFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    externalCustomerId?: NullableStringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    externalSubscriptionId?: StringFieldUpdateOperationsInput;

    @Field(() => EnumBillingSubscriptionStatusFieldUpdateOperationsInput, {nullable:true})
    status?: EnumBillingSubscriptionStatusFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    currentPeriodStart?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    currentPeriodEnd?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    cancelAtPeriodEnd?: BoolFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    canceledAt?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => GraphQLJSON, {nullable:true})
    metadata?: any;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => UserUpdateOneRequiredWithoutBillingSubscriptionsNestedInput, {nullable:true})
    @Type(() => UserUpdateOneRequiredWithoutBillingSubscriptionsNestedInput)
    user?: UserUpdateOneRequiredWithoutBillingSubscriptionsNestedInput;

    @Field(() => AppUpdateOneRequiredWithoutBillingSubscriptionsNestedInput, {nullable:true})
    app?: AppUpdateOneRequiredWithoutBillingSubscriptionsNestedInput;

    @Field(() => BillingPlanUpdateOneWithoutSubscriptionsNestedInput, {nullable:true})
    plan?: BillingPlanUpdateOneWithoutSubscriptionsNestedInput;
}
