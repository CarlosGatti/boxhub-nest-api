import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitCreateNestedOneWithoutOperationsFacilityInput } from '../csp-schedule-unit/csp-schedule-unit-create-nested-one-without-operations-facility.input';
import { CspFacilityMemberCreateNestedManyWithoutFacilityInput } from '../csp-facility-member/csp-facility-member-create-nested-many-without-facility.input';
import { CspAdministrativeAreaCreateNestedManyWithoutFacilityInput } from '../csp-administrative-area/csp-administrative-area-create-nested-many-without-facility.input';
import { CspHousingPodCreateNestedManyWithoutFacilityInput } from '../csp-housing-pod/csp-housing-pod-create-nested-many-without-facility.input';
import { CspInmateCreateNestedManyWithoutFacilityInput } from '../csp-inmate/csp-inmate-create-nested-many-without-facility.input';
import { CspAccountabilitySnapshotCreateNestedManyWithoutFacilityInput } from '../csp-accountability-snapshot/csp-accountability-snapshot-create-nested-many-without-facility.input';
import { CspDeescalationRequestCreateNestedManyWithoutFacilityInput } from '../csp-deescalation-request/csp-deescalation-request-create-nested-many-without-facility.input';
import { CspShiftHandoffCreateNestedManyWithoutFacilityInput } from '../csp-shift-handoff/csp-shift-handoff-create-nested-many-without-facility.input';
import { CspDisplayProfileCreateNestedManyWithoutFacilityInput } from '../csp-display-profile/csp-display-profile-create-nested-many-without-facility.input';
import { CspOperationsAuditEventCreateNestedManyWithoutFacilityInput } from '../csp-operations-audit-event/csp-operations-audit-event-create-nested-many-without-facility.input';
import { CspPorterPositionCreateNestedManyWithoutFacilityInput } from '../csp-porter-position/csp-porter-position-create-nested-many-without-facility.input';
import { CspPorterAssignmentCreateNestedManyWithoutFacilityInput } from '../csp-porter-assignment/csp-porter-assignment-create-nested-many-without-facility.input';
import { CspPorterWorkCalendarCreateNestedManyWithoutFacilityInput } from '../csp-porter-work-calendar/csp-porter-work-calendar-create-nested-many-without-facility.input';

@InputType()
export class CspOperationsFacilityCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    name!: string;

    @Field(() => String, {nullable:true})
    timezone?: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => CspScheduleUnitCreateNestedOneWithoutOperationsFacilityInput, {nullable:true})
    scheduleUnit?: CspScheduleUnitCreateNestedOneWithoutOperationsFacilityInput;

    @Field(() => CspFacilityMemberCreateNestedManyWithoutFacilityInput, {nullable:true})
    members?: CspFacilityMemberCreateNestedManyWithoutFacilityInput;

    @Field(() => CspAdministrativeAreaCreateNestedManyWithoutFacilityInput, {nullable:true})
    areas?: CspAdministrativeAreaCreateNestedManyWithoutFacilityInput;

    @Field(() => CspHousingPodCreateNestedManyWithoutFacilityInput, {nullable:true})
    pods?: CspHousingPodCreateNestedManyWithoutFacilityInput;

    @Field(() => CspInmateCreateNestedManyWithoutFacilityInput, {nullable:true})
    inmates?: CspInmateCreateNestedManyWithoutFacilityInput;

    @Field(() => CspAccountabilitySnapshotCreateNestedManyWithoutFacilityInput, {nullable:true})
    snapshots?: CspAccountabilitySnapshotCreateNestedManyWithoutFacilityInput;

    @Field(() => CspDeescalationRequestCreateNestedManyWithoutFacilityInput, {nullable:true})
    requests?: CspDeescalationRequestCreateNestedManyWithoutFacilityInput;

    @Field(() => CspShiftHandoffCreateNestedManyWithoutFacilityInput, {nullable:true})
    handoffs?: CspShiftHandoffCreateNestedManyWithoutFacilityInput;

    @Field(() => CspDisplayProfileCreateNestedManyWithoutFacilityInput, {nullable:true})
    displayProfiles?: CspDisplayProfileCreateNestedManyWithoutFacilityInput;

    @Field(() => CspOperationsAuditEventCreateNestedManyWithoutFacilityInput, {nullable:true})
    auditEvents?: CspOperationsAuditEventCreateNestedManyWithoutFacilityInput;

    @Field(() => CspPorterPositionCreateNestedManyWithoutFacilityInput, {nullable:true})
    porterPositions?: CspPorterPositionCreateNestedManyWithoutFacilityInput;

    @Field(() => CspPorterAssignmentCreateNestedManyWithoutFacilityInput, {nullable:true})
    porterAssignments?: CspPorterAssignmentCreateNestedManyWithoutFacilityInput;

    @Field(() => CspPorterWorkCalendarCreateNestedManyWithoutFacilityInput, {nullable:true})
    porterWorkCalendars?: CspPorterWorkCalendarCreateNestedManyWithoutFacilityInput;
}
