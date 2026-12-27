import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumCspDeescalationStatusFieldUpdateOperationsInput } from '../prisma/enum-csp-deescalation-status-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { NullableDateTimeFieldUpdateOperationsInput } from '../prisma/nullable-date-time-field-update-operations.input';
import { CspDeescalationRequestEventUncheckedUpdateManyWithoutRequestNestedInput } from '../csp-deescalation-request-event/csp-deescalation-request-event-unchecked-update-many-without-request-nested.input';
import { CspShiftHandoffRequestUncheckedUpdateManyWithoutRequestNestedInput } from '../csp-shift-handoff-request/csp-shift-handoff-request-unchecked-update-many-without-request-nested.input';

@InputType()
export class CspDeescalationRequestUncheckedUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    facilityId?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    publicId?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    inmateId?: StringFieldUpdateOperationsInput;

    @Field(() => EnumCspDeescalationStatusFieldUpdateOperationsInput, {nullable:true})
    status?: EnumCspDeescalationStatusFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    lockVersion?: IntFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    requestedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    requestedByUserId?: IntFieldUpdateOperationsInput;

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

    @Field(() => CspDeescalationRequestEventUncheckedUpdateManyWithoutRequestNestedInput, {nullable:true})
    events?: CspDeescalationRequestEventUncheckedUpdateManyWithoutRequestNestedInput;

    @Field(() => CspShiftHandoffRequestUncheckedUpdateManyWithoutRequestNestedInput, {nullable:true})
    handoffLinks?: CspShiftHandoffRequestUncheckedUpdateManyWithoutRequestNestedInput;
}
