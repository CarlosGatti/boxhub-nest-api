import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumCspPorterAssignmentEventTypeFieldUpdateOperationsInput } from '../prisma/enum-csp-porter-assignment-event-type-field-update-operations.input';
import { NullableEnumCspPorterAssignmentStatusFieldUpdateOperationsInput } from '../prisma/nullable-enum-csp-porter-assignment-status-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';

@InputType()
export class CspPorterAssignmentEventUncheckedUpdateManyInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    assignmentId?: StringFieldUpdateOperationsInput;

    @Field(() => EnumCspPorterAssignmentEventTypeFieldUpdateOperationsInput, {nullable:true})
    eventType?: EnumCspPorterAssignmentEventTypeFieldUpdateOperationsInput;

    @Field(() => NullableEnumCspPorterAssignmentStatusFieldUpdateOperationsInput, {nullable:true})
    previousStatus?: NullableEnumCspPorterAssignmentStatusFieldUpdateOperationsInput;

    @Field(() => NullableEnumCspPorterAssignmentStatusFieldUpdateOperationsInput, {nullable:true})
    newStatus?: NullableEnumCspPorterAssignmentStatusFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    actorUserId?: IntFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    occurredAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    reason?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    administrativeNote?: NullableStringFieldUpdateOperationsInput;
}
