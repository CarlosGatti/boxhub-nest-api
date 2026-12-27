import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumCspPorterAssignmentEventTypeFieldUpdateOperationsInput } from '../prisma/enum-csp-porter-assignment-event-type-field-update-operations.input';
import { NullableEnumCspPorterAssignmentStatusFieldUpdateOperationsInput } from '../prisma/nullable-enum-csp-porter-assignment-status-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { CspPorterAssignmentUpdateOneRequiredWithoutEventsNestedInput } from '../csp-porter-assignment/csp-porter-assignment-update-one-required-without-events-nested.input';
import { UserUpdateOneRequiredWithoutCspPorterAssignmentEventsNestedInput } from '../user/user-update-one-required-without-csp-porter-assignment-events-nested.input';
import { Type } from 'class-transformer';

@InputType()
export class CspPorterAssignmentEventUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => EnumCspPorterAssignmentEventTypeFieldUpdateOperationsInput, {nullable:true})
    eventType?: EnumCspPorterAssignmentEventTypeFieldUpdateOperationsInput;

    @Field(() => NullableEnumCspPorterAssignmentStatusFieldUpdateOperationsInput, {nullable:true})
    previousStatus?: NullableEnumCspPorterAssignmentStatusFieldUpdateOperationsInput;

    @Field(() => NullableEnumCspPorterAssignmentStatusFieldUpdateOperationsInput, {nullable:true})
    newStatus?: NullableEnumCspPorterAssignmentStatusFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    occurredAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    reason?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    administrativeNote?: NullableStringFieldUpdateOperationsInput;

    @Field(() => CspPorterAssignmentUpdateOneRequiredWithoutEventsNestedInput, {nullable:true})
    assignment?: CspPorterAssignmentUpdateOneRequiredWithoutEventsNestedInput;

    @Field(() => UserUpdateOneRequiredWithoutCspPorterAssignmentEventsNestedInput, {nullable:true})
    @Type(() => UserUpdateOneRequiredWithoutCspPorterAssignmentEventsNestedInput)
    actor?: UserUpdateOneRequiredWithoutCspPorterAssignmentEventsNestedInput;
}
