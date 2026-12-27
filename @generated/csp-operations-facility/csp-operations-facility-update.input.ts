import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { CspScheduleUnitUpdateOneWithoutOperationsFacilityNestedInput } from '../csp-schedule-unit/csp-schedule-unit-update-one-without-operations-facility-nested.input';
import { CspFacilityMemberUpdateManyWithoutFacilityNestedInput } from '../csp-facility-member/csp-facility-member-update-many-without-facility-nested.input';
import { CspAdministrativeAreaUpdateManyWithoutFacilityNestedInput } from '../csp-administrative-area/csp-administrative-area-update-many-without-facility-nested.input';
import { CspHousingPodUpdateManyWithoutFacilityNestedInput } from '../csp-housing-pod/csp-housing-pod-update-many-without-facility-nested.input';
import { CspInmateUpdateManyWithoutFacilityNestedInput } from '../csp-inmate/csp-inmate-update-many-without-facility-nested.input';
import { CspAccountabilitySnapshotUpdateManyWithoutFacilityNestedInput } from '../csp-accountability-snapshot/csp-accountability-snapshot-update-many-without-facility-nested.input';
import { CspDeescalationRequestUpdateManyWithoutFacilityNestedInput } from '../csp-deescalation-request/csp-deescalation-request-update-many-without-facility-nested.input';
import { CspShiftHandoffUpdateManyWithoutFacilityNestedInput } from '../csp-shift-handoff/csp-shift-handoff-update-many-without-facility-nested.input';
import { CspDisplayProfileUpdateManyWithoutFacilityNestedInput } from '../csp-display-profile/csp-display-profile-update-many-without-facility-nested.input';
import { CspOperationsAuditEventUpdateManyWithoutFacilityNestedInput } from '../csp-operations-audit-event/csp-operations-audit-event-update-many-without-facility-nested.input';
import { CspPorterPositionUpdateManyWithoutFacilityNestedInput } from '../csp-porter-position/csp-porter-position-update-many-without-facility-nested.input';
import { CspPorterAssignmentUpdateManyWithoutFacilityNestedInput } from '../csp-porter-assignment/csp-porter-assignment-update-many-without-facility-nested.input';
import { CspPorterWorkCalendarUpdateManyWithoutFacilityNestedInput } from '../csp-porter-work-calendar/csp-porter-work-calendar-update-many-without-facility-nested.input';

@InputType()
export class CspOperationsFacilityUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    code?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    name?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    timezone?: StringFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => CspScheduleUnitUpdateOneWithoutOperationsFacilityNestedInput, {nullable:true})
    scheduleUnit?: CspScheduleUnitUpdateOneWithoutOperationsFacilityNestedInput;

    @Field(() => CspFacilityMemberUpdateManyWithoutFacilityNestedInput, {nullable:true})
    members?: CspFacilityMemberUpdateManyWithoutFacilityNestedInput;

    @Field(() => CspAdministrativeAreaUpdateManyWithoutFacilityNestedInput, {nullable:true})
    areas?: CspAdministrativeAreaUpdateManyWithoutFacilityNestedInput;

    @Field(() => CspHousingPodUpdateManyWithoutFacilityNestedInput, {nullable:true})
    pods?: CspHousingPodUpdateManyWithoutFacilityNestedInput;

    @Field(() => CspInmateUpdateManyWithoutFacilityNestedInput, {nullable:true})
    inmates?: CspInmateUpdateManyWithoutFacilityNestedInput;

    @Field(() => CspAccountabilitySnapshotUpdateManyWithoutFacilityNestedInput, {nullable:true})
    snapshots?: CspAccountabilitySnapshotUpdateManyWithoutFacilityNestedInput;

    @Field(() => CspDeescalationRequestUpdateManyWithoutFacilityNestedInput, {nullable:true})
    requests?: CspDeescalationRequestUpdateManyWithoutFacilityNestedInput;

    @Field(() => CspShiftHandoffUpdateManyWithoutFacilityNestedInput, {nullable:true})
    handoffs?: CspShiftHandoffUpdateManyWithoutFacilityNestedInput;

    @Field(() => CspDisplayProfileUpdateManyWithoutFacilityNestedInput, {nullable:true})
    displayProfiles?: CspDisplayProfileUpdateManyWithoutFacilityNestedInput;

    @Field(() => CspOperationsAuditEventUpdateManyWithoutFacilityNestedInput, {nullable:true})
    auditEvents?: CspOperationsAuditEventUpdateManyWithoutFacilityNestedInput;

    @Field(() => CspPorterPositionUpdateManyWithoutFacilityNestedInput, {nullable:true})
    porterPositions?: CspPorterPositionUpdateManyWithoutFacilityNestedInput;

    @Field(() => CspPorterAssignmentUpdateManyWithoutFacilityNestedInput, {nullable:true})
    porterAssignments?: CspPorterAssignmentUpdateManyWithoutFacilityNestedInput;

    @Field(() => CspPorterWorkCalendarUpdateManyWithoutFacilityNestedInput, {nullable:true})
    porterWorkCalendars?: CspPorterWorkCalendarUpdateManyWithoutFacilityNestedInput;
}
