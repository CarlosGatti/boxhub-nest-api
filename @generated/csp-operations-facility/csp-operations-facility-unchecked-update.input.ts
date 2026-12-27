import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { CspFacilityMemberUncheckedUpdateManyWithoutFacilityNestedInput } from '../csp-facility-member/csp-facility-member-unchecked-update-many-without-facility-nested.input';
import { CspAdministrativeAreaUncheckedUpdateManyWithoutFacilityNestedInput } from '../csp-administrative-area/csp-administrative-area-unchecked-update-many-without-facility-nested.input';
import { CspHousingPodUncheckedUpdateManyWithoutFacilityNestedInput } from '../csp-housing-pod/csp-housing-pod-unchecked-update-many-without-facility-nested.input';
import { CspInmateUncheckedUpdateManyWithoutFacilityNestedInput } from '../csp-inmate/csp-inmate-unchecked-update-many-without-facility-nested.input';
import { CspAccountabilitySnapshotUncheckedUpdateManyWithoutFacilityNestedInput } from '../csp-accountability-snapshot/csp-accountability-snapshot-unchecked-update-many-without-facility-nested.input';
import { CspDeescalationRequestUncheckedUpdateManyWithoutFacilityNestedInput } from '../csp-deescalation-request/csp-deescalation-request-unchecked-update-many-without-facility-nested.input';
import { CspShiftHandoffUncheckedUpdateManyWithoutFacilityNestedInput } from '../csp-shift-handoff/csp-shift-handoff-unchecked-update-many-without-facility-nested.input';
import { CspDisplayProfileUncheckedUpdateManyWithoutFacilityNestedInput } from '../csp-display-profile/csp-display-profile-unchecked-update-many-without-facility-nested.input';
import { CspOperationsAuditEventUncheckedUpdateManyWithoutFacilityNestedInput } from '../csp-operations-audit-event/csp-operations-audit-event-unchecked-update-many-without-facility-nested.input';
import { CspPorterPositionUncheckedUpdateManyWithoutFacilityNestedInput } from '../csp-porter-position/csp-porter-position-unchecked-update-many-without-facility-nested.input';
import { CspPorterAssignmentUncheckedUpdateManyWithoutFacilityNestedInput } from '../csp-porter-assignment/csp-porter-assignment-unchecked-update-many-without-facility-nested.input';
import { CspPorterWorkCalendarUncheckedUpdateManyWithoutFacilityNestedInput } from '../csp-porter-work-calendar/csp-porter-work-calendar-unchecked-update-many-without-facility-nested.input';

@InputType()
export class CspOperationsFacilityUncheckedUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    code?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    name?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    timezone?: StringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    scheduleUnitId?: NullableStringFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => CspFacilityMemberUncheckedUpdateManyWithoutFacilityNestedInput, {nullable:true})
    members?: CspFacilityMemberUncheckedUpdateManyWithoutFacilityNestedInput;

    @Field(() => CspAdministrativeAreaUncheckedUpdateManyWithoutFacilityNestedInput, {nullable:true})
    areas?: CspAdministrativeAreaUncheckedUpdateManyWithoutFacilityNestedInput;

    @Field(() => CspHousingPodUncheckedUpdateManyWithoutFacilityNestedInput, {nullable:true})
    pods?: CspHousingPodUncheckedUpdateManyWithoutFacilityNestedInput;

    @Field(() => CspInmateUncheckedUpdateManyWithoutFacilityNestedInput, {nullable:true})
    inmates?: CspInmateUncheckedUpdateManyWithoutFacilityNestedInput;

    @Field(() => CspAccountabilitySnapshotUncheckedUpdateManyWithoutFacilityNestedInput, {nullable:true})
    snapshots?: CspAccountabilitySnapshotUncheckedUpdateManyWithoutFacilityNestedInput;

    @Field(() => CspDeescalationRequestUncheckedUpdateManyWithoutFacilityNestedInput, {nullable:true})
    requests?: CspDeescalationRequestUncheckedUpdateManyWithoutFacilityNestedInput;

    @Field(() => CspShiftHandoffUncheckedUpdateManyWithoutFacilityNestedInput, {nullable:true})
    handoffs?: CspShiftHandoffUncheckedUpdateManyWithoutFacilityNestedInput;

    @Field(() => CspDisplayProfileUncheckedUpdateManyWithoutFacilityNestedInput, {nullable:true})
    displayProfiles?: CspDisplayProfileUncheckedUpdateManyWithoutFacilityNestedInput;

    @Field(() => CspOperationsAuditEventUncheckedUpdateManyWithoutFacilityNestedInput, {nullable:true})
    auditEvents?: CspOperationsAuditEventUncheckedUpdateManyWithoutFacilityNestedInput;

    @Field(() => CspPorterPositionUncheckedUpdateManyWithoutFacilityNestedInput, {nullable:true})
    porterPositions?: CspPorterPositionUncheckedUpdateManyWithoutFacilityNestedInput;

    @Field(() => CspPorterAssignmentUncheckedUpdateManyWithoutFacilityNestedInput, {nullable:true})
    porterAssignments?: CspPorterAssignmentUncheckedUpdateManyWithoutFacilityNestedInput;

    @Field(() => CspPorterWorkCalendarUncheckedUpdateManyWithoutFacilityNestedInput, {nullable:true})
    porterWorkCalendars?: CspPorterWorkCalendarUncheckedUpdateManyWithoutFacilityNestedInput;
}
