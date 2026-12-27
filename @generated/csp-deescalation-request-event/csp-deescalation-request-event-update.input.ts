import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableEnumCspDeescalationStatusFieldUpdateOperationsInput } from '../prisma/nullable-enum-csp-deescalation-status-field-update-operations.input';
import { EnumCspDeescalationStatusFieldUpdateOperationsInput } from '../prisma/enum-csp-deescalation-status-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { CspDeescalationRequestUpdateOneRequiredWithoutEventsNestedInput } from '../csp-deescalation-request/csp-deescalation-request-update-one-required-without-events-nested.input';
import { UserUpdateOneRequiredWithoutCspDeescalationEventsNestedInput } from '../user/user-update-one-required-without-csp-deescalation-events-nested.input';
import { Type } from 'class-transformer';

@InputType()
export class CspDeescalationRequestEventUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => NullableEnumCspDeescalationStatusFieldUpdateOperationsInput, {nullable:true})
    fromStatus?: NullableEnumCspDeescalationStatusFieldUpdateOperationsInput;

    @Field(() => EnumCspDeescalationStatusFieldUpdateOperationsInput, {nullable:true})
    toStatus?: EnumCspDeescalationStatusFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    occurredAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    note?: NullableStringFieldUpdateOperationsInput;

    @Field(() => CspDeescalationRequestUpdateOneRequiredWithoutEventsNestedInput, {nullable:true})
    request?: CspDeescalationRequestUpdateOneRequiredWithoutEventsNestedInput;

    @Field(() => UserUpdateOneRequiredWithoutCspDeescalationEventsNestedInput, {nullable:true})
    @Type(() => UserUpdateOneRequiredWithoutCspDeescalationEventsNestedInput)
    actor?: UserUpdateOneRequiredWithoutCspDeescalationEventsNestedInput;
}
