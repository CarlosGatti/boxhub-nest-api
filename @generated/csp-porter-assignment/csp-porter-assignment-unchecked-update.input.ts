import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumCspPorterAssignmentStatusFieldUpdateOperationsInput } from '../prisma/enum-csp-porter-assignment-status-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { NullableDateTimeFieldUpdateOperationsInput } from '../prisma/nullable-date-time-field-update-operations.input';
import { NullableIntFieldUpdateOperationsInput } from '../prisma/nullable-int-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { CspPorterAssignmentUncheckedUpdateManyWithoutReplacesAssignmentNestedInput } from './csp-porter-assignment-unchecked-update-many-without-replaces-assignment-nested.input';
import { CspPorterAssignmentEventUncheckedUpdateManyWithoutAssignmentNestedInput } from '../csp-porter-assignment-event/csp-porter-assignment-event-unchecked-update-many-without-assignment-nested.input';

@InputType()
export class CspPorterAssignmentUncheckedUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    facilityId?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    positionId?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    inmateId?: StringFieldUpdateOperationsInput;

    @Field(() => EnumCspPorterAssignmentStatusFieldUpdateOperationsInput, {nullable:true})
    status?: EnumCspPorterAssignmentStatusFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    lockVersion?: IntFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    voluntaryParticipationConfirmedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    assignedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    endedAt?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    assignedByUserId?: IntFieldUpdateOperationsInput;

    @Field(() => NullableIntFieldUpdateOperationsInput, {nullable:true})
    endedByUserId?: NullableIntFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    endReason?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    administrativeNote?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    replacesAssignmentId?: NullableStringFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => CspPorterAssignmentUncheckedUpdateManyWithoutReplacesAssignmentNestedInput, {nullable:true})
    replacementFor?: CspPorterAssignmentUncheckedUpdateManyWithoutReplacesAssignmentNestedInput;

    @Field(() => CspPorterAssignmentEventUncheckedUpdateManyWithoutAssignmentNestedInput, {nullable:true})
    events?: CspPorterAssignmentEventUncheckedUpdateManyWithoutAssignmentNestedInput;
}
