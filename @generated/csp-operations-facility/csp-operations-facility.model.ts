import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { CspScheduleUnit } from '../csp-schedule-unit/csp-schedule-unit.model';
import { CspFacilityMember } from '../csp-facility-member/csp-facility-member.model';
import { CspAdministrativeArea } from '../csp-administrative-area/csp-administrative-area.model';
import { CspHousingPod } from '../csp-housing-pod/csp-housing-pod.model';
import { CspInmate } from '../csp-inmate/csp-inmate.model';
import { CspAccountabilitySnapshot } from '../csp-accountability-snapshot/csp-accountability-snapshot.model';
import { CspDeescalationRequest } from '../csp-deescalation-request/csp-deescalation-request.model';
import { CspShiftHandoff } from '../csp-shift-handoff/csp-shift-handoff.model';
import { CspDisplayProfile } from '../csp-display-profile/csp-display-profile.model';
import { CspOperationsAuditEvent } from '../csp-operations-audit-event/csp-operations-audit-event.model';
import { CspPorterPosition } from '../csp-porter-position/csp-porter-position.model';
import { CspPorterAssignment } from '../csp-porter-assignment/csp-porter-assignment.model';
import { CspPorterWorkCalendar } from '../csp-porter-work-calendar/csp-porter-work-calendar.model';
import { CspOperationsFacilityCount } from './csp-operations-facility-count.output';

@ObjectType()
export class CspOperationsFacility {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    name!: string;

    @Field(() => String, {nullable:false,defaultValue:'America/Denver'})
    timezone!: string;

    @Field(() => String, {nullable:true})
    scheduleUnitId!: string | null;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => CspScheduleUnit, {nullable:true})
    scheduleUnit?: CspScheduleUnit | null;

    @Field(() => [CspFacilityMember], {nullable:true})
    members?: Array<CspFacilityMember>;

    @Field(() => [CspAdministrativeArea], {nullable:true})
    areas?: Array<CspAdministrativeArea>;

    @Field(() => [CspHousingPod], {nullable:true})
    pods?: Array<CspHousingPod>;

    @Field(() => [CspInmate], {nullable:true})
    inmates?: Array<CspInmate>;

    @Field(() => [CspAccountabilitySnapshot], {nullable:true})
    snapshots?: Array<CspAccountabilitySnapshot>;

    @Field(() => [CspDeescalationRequest], {nullable:true})
    requests?: Array<CspDeescalationRequest>;

    @Field(() => [CspShiftHandoff], {nullable:true})
    handoffs?: Array<CspShiftHandoff>;

    @Field(() => [CspDisplayProfile], {nullable:true})
    displayProfiles?: Array<CspDisplayProfile>;

    @Field(() => [CspOperationsAuditEvent], {nullable:true})
    auditEvents?: Array<CspOperationsAuditEvent>;

    @Field(() => [CspPorterPosition], {nullable:true})
    porterPositions?: Array<CspPorterPosition>;

    @Field(() => [CspPorterAssignment], {nullable:true})
    porterAssignments?: Array<CspPorterAssignment>;

    @Field(() => [CspPorterWorkCalendar], {nullable:true})
    porterWorkCalendars?: Array<CspPorterWorkCalendar>;

    @Field(() => CspOperationsFacilityCount, {nullable:false})
    _count?: CspOperationsFacilityCount;
}
