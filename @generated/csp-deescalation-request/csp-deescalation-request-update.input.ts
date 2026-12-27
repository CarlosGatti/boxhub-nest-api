import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumCspDeescalationStatusFieldUpdateOperationsInput } from '../prisma/enum-csp-deescalation-status-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { NullableDateTimeFieldUpdateOperationsInput } from '../prisma/nullable-date-time-field-update-operations.input';
import { CspOperationsFacilityUpdateOneRequiredWithoutRequestsNestedInput } from '../csp-operations-facility/csp-operations-facility-update-one-required-without-requests-nested.input';
import { CspInmateUpdateOneRequiredWithoutRequestsNestedInput } from '../csp-inmate/csp-inmate-update-one-required-without-requests-nested.input';
import { UserUpdateOneRequiredWithoutCspDeescalationRequestsCreatedNestedInput } from '../user/user-update-one-required-without-csp-deescalation-requests-created-nested.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestEventUpdateManyWithoutRequestNestedInput } from '../csp-deescalation-request-event/csp-deescalation-request-event-update-many-without-request-nested.input';
import { CspShiftHandoffRequestUpdateManyWithoutRequestNestedInput } from '../csp-shift-handoff-request/csp-shift-handoff-request-update-many-without-request-nested.input';

@InputType()
export class CspDeescalationRequestUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    publicId?: StringFieldUpdateOperationsInput;

    @Field(() => EnumCspDeescalationStatusFieldUpdateOperationsInput, {nullable:true})
    status?: EnumCspDeescalationStatusFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    lockVersion?: IntFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    requestedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    assignedTeamLabel?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    completedAt?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    administrativeNote?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    createdShiftCode?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    responsibleTeamLabel?: NullableStringFieldUpdateOperationsInput;

    @Field(() => CspOperationsFacilityUpdateOneRequiredWithoutRequestsNestedInput, {nullable:true})
    facility?: CspOperationsFacilityUpdateOneRequiredWithoutRequestsNestedInput;

    @Field(() => CspInmateUpdateOneRequiredWithoutRequestsNestedInput, {nullable:true})
    inmate?: CspInmateUpdateOneRequiredWithoutRequestsNestedInput;

    @Field(() => UserUpdateOneRequiredWithoutCspDeescalationRequestsCreatedNestedInput, {nullable:true})
    @Type(() => UserUpdateOneRequiredWithoutCspDeescalationRequestsCreatedNestedInput)
    requestedBy?: UserUpdateOneRequiredWithoutCspDeescalationRequestsCreatedNestedInput;

    @Field(() => CspDeescalationRequestEventUpdateManyWithoutRequestNestedInput, {nullable:true})
    events?: CspDeescalationRequestEventUpdateManyWithoutRequestNestedInput;

    @Field(() => CspShiftHandoffRequestUpdateManyWithoutRequestNestedInput, {nullable:true})
    handoffLinks?: CspShiftHandoffRequestUpdateManyWithoutRequestNestedInput;
}
