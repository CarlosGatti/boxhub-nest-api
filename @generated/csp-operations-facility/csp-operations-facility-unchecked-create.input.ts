import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspFacilityMemberUncheckedCreateNestedManyWithoutFacilityInput } from '../csp-facility-member/csp-facility-member-unchecked-create-nested-many-without-facility.input';
import { CspAdministrativeAreaUncheckedCreateNestedManyWithoutFacilityInput } from '../csp-administrative-area/csp-administrative-area-unchecked-create-nested-many-without-facility.input';
import { CspHousingPodUncheckedCreateNestedManyWithoutFacilityInput } from '../csp-housing-pod/csp-housing-pod-unchecked-create-nested-many-without-facility.input';
import { CspInmateUncheckedCreateNestedManyWithoutFacilityInput } from '../csp-inmate/csp-inmate-unchecked-create-nested-many-without-facility.input';
import { CspAccountabilitySnapshotUncheckedCreateNestedManyWithoutFacilityInput } from '../csp-accountability-snapshot/csp-accountability-snapshot-unchecked-create-nested-many-without-facility.input';
import { CspDeescalationRequestUncheckedCreateNestedManyWithoutFacilityInput } from '../csp-deescalation-request/csp-deescalation-request-unchecked-create-nested-many-without-facility.input';
import { CspShiftHandoffUncheckedCreateNestedManyWithoutFacilityInput } from '../csp-shift-handoff/csp-shift-handoff-unchecked-create-nested-many-without-facility.input';
import { CspDisplayProfileUncheckedCreateNestedManyWithoutFacilityInput } from '../csp-display-profile/csp-display-profile-unchecked-create-nested-many-without-facility.input';
import { CspOperationsAuditEventUncheckedCreateNestedManyWithoutFacilityInput } from '../csp-operations-audit-event/csp-operations-audit-event-unchecked-create-nested-many-without-facility.input';
import { CspPorterPositionUncheckedCreateNestedManyWithoutFacilityInput } from '../csp-porter-position/csp-porter-position-unchecked-create-nested-many-without-facility.input';
import { CspPorterAssignmentUncheckedCreateNestedManyWithoutFacilityInput } from '../csp-porter-assignment/csp-porter-assignment-unchecked-create-nested-many-without-facility.input';
import { CspPorterWorkCalendarUncheckedCreateNestedManyWithoutFacilityInput } from '../csp-porter-work-calendar/csp-porter-work-calendar-unchecked-create-nested-many-without-facility.input';

@InputType()
export class CspOperationsFacilityUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    name!: string;

    @Field(() => String, {nullable:true})
    timezone?: string;

    @Field(() => String, {nullable:true})
    scheduleUnitId?: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => CspFacilityMemberUncheckedCreateNestedManyWithoutFacilityInput, {nullable:true})
    members?: CspFacilityMemberUncheckedCreateNestedManyWithoutFacilityInput;

    @Field(() => CspAdministrativeAreaUncheckedCreateNestedManyWithoutFacilityInput, {nullable:true})
    areas?: CspAdministrativeAreaUncheckedCreateNestedManyWithoutFacilityInput;

    @Field(() => CspHousingPodUncheckedCreateNestedManyWithoutFacilityInput, {nullable:true})
    pods?: CspHousingPodUncheckedCreateNestedManyWithoutFacilityInput;

    @Field(() => CspInmateUncheckedCreateNestedManyWithoutFacilityInput, {nullable:true})
    inmates?: CspInmateUncheckedCreateNestedManyWithoutFacilityInput;

    @Field(() => CspAccountabilitySnapshotUncheckedCreateNestedManyWithoutFacilityInput, {nullable:true})
    snapshots?: CspAccountabilitySnapshotUncheckedCreateNestedManyWithoutFacilityInput;

    @Field(() => CspDeescalationRequestUncheckedCreateNestedManyWithoutFacilityInput, {nullable:true})
    requests?: CspDeescalationRequestUncheckedCreateNestedManyWithoutFacilityInput;

    @Field(() => CspShiftHandoffUncheckedCreateNestedManyWithoutFacilityInput, {nullable:true})
    handoffs?: CspShiftHandoffUncheckedCreateNestedManyWithoutFacilityInput;

    @Field(() => CspDisplayProfileUncheckedCreateNestedManyWithoutFacilityInput, {nullable:true})
    displayProfiles?: CspDisplayProfileUncheckedCreateNestedManyWithoutFacilityInput;

    @Field(() => CspOperationsAuditEventUncheckedCreateNestedManyWithoutFacilityInput, {nullable:true})
    auditEvents?: CspOperationsAuditEventUncheckedCreateNestedManyWithoutFacilityInput;

    @Field(() => CspPorterPositionUncheckedCreateNestedManyWithoutFacilityInput, {nullable:true})
    porterPositions?: CspPorterPositionUncheckedCreateNestedManyWithoutFacilityInput;

    @Field(() => CspPorterAssignmentUncheckedCreateNestedManyWithoutFacilityInput, {nullable:true})
    porterAssignments?: CspPorterAssignmentUncheckedCreateNestedManyWithoutFacilityInput;

    @Field(() => CspPorterWorkCalendarUncheckedCreateNestedManyWithoutFacilityInput, {nullable:true})
    porterWorkCalendars?: CspPorterWorkCalendarUncheckedCreateNestedManyWithoutFacilityInput;
}
