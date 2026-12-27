import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumCspPorterAssignmentStatusFieldUpdateOperationsInput } from '../prisma/enum-csp-porter-assignment-status-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { NullableDateTimeFieldUpdateOperationsInput } from '../prisma/nullable-date-time-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { CspOperationsFacilityUpdateOneRequiredWithoutPorterAssignmentsNestedInput } from '../csp-operations-facility/csp-operations-facility-update-one-required-without-porter-assignments-nested.input';
import { CspPorterPositionUpdateOneRequiredWithoutAssignmentsNestedInput } from '../csp-porter-position/csp-porter-position-update-one-required-without-assignments-nested.input';
import { CspInmateUpdateOneRequiredWithoutPorterAssignmentsNestedInput } from '../csp-inmate/csp-inmate-update-one-required-without-porter-assignments-nested.input';
import { UserUpdateOneRequiredWithoutCspPorterAssignmentsAssignedNestedInput } from '../user/user-update-one-required-without-csp-porter-assignments-assigned-nested.input';
import { Type } from 'class-transformer';
import { UserUpdateOneWithoutCspPorterAssignmentsEndedNestedInput } from '../user/user-update-one-without-csp-porter-assignments-ended-nested.input';
import { CspPorterAssignmentUpdateOneWithoutReplacementForNestedInput } from './csp-porter-assignment-update-one-without-replacement-for-nested.input';
import { CspPorterAssignmentUpdateManyWithoutReplacesAssignmentNestedInput } from './csp-porter-assignment-update-many-without-replaces-assignment-nested.input';
import { CspPorterAssignmentEventUpdateManyWithoutAssignmentNestedInput } from '../csp-porter-assignment-event/csp-porter-assignment-event-update-many-without-assignment-nested.input';

@InputType()
export class CspPorterAssignmentUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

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

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    endReason?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    administrativeNote?: NullableStringFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => CspOperationsFacilityUpdateOneRequiredWithoutPorterAssignmentsNestedInput, {nullable:true})
    facility?: CspOperationsFacilityUpdateOneRequiredWithoutPorterAssignmentsNestedInput;

    @Field(() => CspPorterPositionUpdateOneRequiredWithoutAssignmentsNestedInput, {nullable:true})
    position?: CspPorterPositionUpdateOneRequiredWithoutAssignmentsNestedInput;

    @Field(() => CspInmateUpdateOneRequiredWithoutPorterAssignmentsNestedInput, {nullable:true})
    inmate?: CspInmateUpdateOneRequiredWithoutPorterAssignmentsNestedInput;

    @Field(() => UserUpdateOneRequiredWithoutCspPorterAssignmentsAssignedNestedInput, {nullable:true})
    @Type(() => UserUpdateOneRequiredWithoutCspPorterAssignmentsAssignedNestedInput)
    assignedBy?: UserUpdateOneRequiredWithoutCspPorterAssignmentsAssignedNestedInput;

    @Field(() => UserUpdateOneWithoutCspPorterAssignmentsEndedNestedInput, {nullable:true})
    @Type(() => UserUpdateOneWithoutCspPorterAssignmentsEndedNestedInput)
    endedBy?: UserUpdateOneWithoutCspPorterAssignmentsEndedNestedInput;

    @Field(() => CspPorterAssignmentUpdateOneWithoutReplacementForNestedInput, {nullable:true})
    replacesAssignment?: CspPorterAssignmentUpdateOneWithoutReplacementForNestedInput;

    @Field(() => CspPorterAssignmentUpdateManyWithoutReplacesAssignmentNestedInput, {nullable:true})
    replacementFor?: CspPorterAssignmentUpdateManyWithoutReplacesAssignmentNestedInput;

    @Field(() => CspPorterAssignmentEventUpdateManyWithoutAssignmentNestedInput, {nullable:true})
    events?: CspPorterAssignmentEventUpdateManyWithoutAssignmentNestedInput;
}
