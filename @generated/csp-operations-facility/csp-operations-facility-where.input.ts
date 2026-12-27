import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { CspScheduleUnitNullableRelationFilter } from '../csp-schedule-unit/csp-schedule-unit-nullable-relation-filter.input';
import { CspFacilityMemberListRelationFilter } from '../csp-facility-member/csp-facility-member-list-relation-filter.input';
import { CspAdministrativeAreaListRelationFilter } from '../csp-administrative-area/csp-administrative-area-list-relation-filter.input';
import { CspHousingPodListRelationFilter } from '../csp-housing-pod/csp-housing-pod-list-relation-filter.input';
import { CspInmateListRelationFilter } from '../csp-inmate/csp-inmate-list-relation-filter.input';
import { CspAccountabilitySnapshotListRelationFilter } from '../csp-accountability-snapshot/csp-accountability-snapshot-list-relation-filter.input';
import { CspDeescalationRequestListRelationFilter } from '../csp-deescalation-request/csp-deescalation-request-list-relation-filter.input';
import { CspShiftHandoffListRelationFilter } from '../csp-shift-handoff/csp-shift-handoff-list-relation-filter.input';
import { CspDisplayProfileListRelationFilter } from '../csp-display-profile/csp-display-profile-list-relation-filter.input';
import { CspOperationsAuditEventListRelationFilter } from '../csp-operations-audit-event/csp-operations-audit-event-list-relation-filter.input';
import { CspPorterPositionListRelationFilter } from '../csp-porter-position/csp-porter-position-list-relation-filter.input';
import { CspPorterAssignmentListRelationFilter } from '../csp-porter-assignment/csp-porter-assignment-list-relation-filter.input';
import { CspPorterWorkCalendarListRelationFilter } from '../csp-porter-work-calendar/csp-porter-work-calendar-list-relation-filter.input';

@InputType()
export class CspOperationsFacilityWhereInput {

    @Field(() => [CspOperationsFacilityWhereInput], {nullable:true})
    AND?: Array<CspOperationsFacilityWhereInput>;

    @Field(() => [CspOperationsFacilityWhereInput], {nullable:true})
    OR?: Array<CspOperationsFacilityWhereInput>;

    @Field(() => [CspOperationsFacilityWhereInput], {nullable:true})
    NOT?: Array<CspOperationsFacilityWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    code?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    name?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    timezone?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    scheduleUnitId?: StringNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => CspScheduleUnitNullableRelationFilter, {nullable:true})
    scheduleUnit?: CspScheduleUnitNullableRelationFilter;

    @Field(() => CspFacilityMemberListRelationFilter, {nullable:true})
    members?: CspFacilityMemberListRelationFilter;

    @Field(() => CspAdministrativeAreaListRelationFilter, {nullable:true})
    areas?: CspAdministrativeAreaListRelationFilter;

    @Field(() => CspHousingPodListRelationFilter, {nullable:true})
    pods?: CspHousingPodListRelationFilter;

    @Field(() => CspInmateListRelationFilter, {nullable:true})
    inmates?: CspInmateListRelationFilter;

    @Field(() => CspAccountabilitySnapshotListRelationFilter, {nullable:true})
    snapshots?: CspAccountabilitySnapshotListRelationFilter;

    @Field(() => CspDeescalationRequestListRelationFilter, {nullable:true})
    requests?: CspDeescalationRequestListRelationFilter;

    @Field(() => CspShiftHandoffListRelationFilter, {nullable:true})
    handoffs?: CspShiftHandoffListRelationFilter;

    @Field(() => CspDisplayProfileListRelationFilter, {nullable:true})
    displayProfiles?: CspDisplayProfileListRelationFilter;

    @Field(() => CspOperationsAuditEventListRelationFilter, {nullable:true})
    auditEvents?: CspOperationsAuditEventListRelationFilter;

    @Field(() => CspPorterPositionListRelationFilter, {nullable:true})
    porterPositions?: CspPorterPositionListRelationFilter;

    @Field(() => CspPorterAssignmentListRelationFilter, {nullable:true})
    porterAssignments?: CspPorterAssignmentListRelationFilter;

    @Field(() => CspPorterWorkCalendarListRelationFilter, {nullable:true})
    porterWorkCalendars?: CspPorterWorkCalendarListRelationFilter;
}
