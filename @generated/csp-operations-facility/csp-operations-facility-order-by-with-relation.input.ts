import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspScheduleUnitOrderByWithRelationInput } from '../csp-schedule-unit/csp-schedule-unit-order-by-with-relation.input';
import { CspFacilityMemberOrderByRelationAggregateInput } from '../csp-facility-member/csp-facility-member-order-by-relation-aggregate.input';
import { CspAdministrativeAreaOrderByRelationAggregateInput } from '../csp-administrative-area/csp-administrative-area-order-by-relation-aggregate.input';
import { CspHousingPodOrderByRelationAggregateInput } from '../csp-housing-pod/csp-housing-pod-order-by-relation-aggregate.input';
import { CspInmateOrderByRelationAggregateInput } from '../csp-inmate/csp-inmate-order-by-relation-aggregate.input';
import { CspAccountabilitySnapshotOrderByRelationAggregateInput } from '../csp-accountability-snapshot/csp-accountability-snapshot-order-by-relation-aggregate.input';
import { CspDeescalationRequestOrderByRelationAggregateInput } from '../csp-deescalation-request/csp-deescalation-request-order-by-relation-aggregate.input';
import { CspShiftHandoffOrderByRelationAggregateInput } from '../csp-shift-handoff/csp-shift-handoff-order-by-relation-aggregate.input';
import { CspDisplayProfileOrderByRelationAggregateInput } from '../csp-display-profile/csp-display-profile-order-by-relation-aggregate.input';
import { CspOperationsAuditEventOrderByRelationAggregateInput } from '../csp-operations-audit-event/csp-operations-audit-event-order-by-relation-aggregate.input';
import { CspPorterPositionOrderByRelationAggregateInput } from '../csp-porter-position/csp-porter-position-order-by-relation-aggregate.input';
import { CspPorterAssignmentOrderByRelationAggregateInput } from '../csp-porter-assignment/csp-porter-assignment-order-by-relation-aggregate.input';
import { CspPorterWorkCalendarOrderByRelationAggregateInput } from '../csp-porter-work-calendar/csp-porter-work-calendar-order-by-relation-aggregate.input';

@InputType()
export class CspOperationsFacilityOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    code?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    name?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    timezone?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    scheduleUnitId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => CspScheduleUnitOrderByWithRelationInput, {nullable:true})
    scheduleUnit?: CspScheduleUnitOrderByWithRelationInput;

    @Field(() => CspFacilityMemberOrderByRelationAggregateInput, {nullable:true})
    members?: CspFacilityMemberOrderByRelationAggregateInput;

    @Field(() => CspAdministrativeAreaOrderByRelationAggregateInput, {nullable:true})
    areas?: CspAdministrativeAreaOrderByRelationAggregateInput;

    @Field(() => CspHousingPodOrderByRelationAggregateInput, {nullable:true})
    pods?: CspHousingPodOrderByRelationAggregateInput;

    @Field(() => CspInmateOrderByRelationAggregateInput, {nullable:true})
    inmates?: CspInmateOrderByRelationAggregateInput;

    @Field(() => CspAccountabilitySnapshotOrderByRelationAggregateInput, {nullable:true})
    snapshots?: CspAccountabilitySnapshotOrderByRelationAggregateInput;

    @Field(() => CspDeescalationRequestOrderByRelationAggregateInput, {nullable:true})
    requests?: CspDeescalationRequestOrderByRelationAggregateInput;

    @Field(() => CspShiftHandoffOrderByRelationAggregateInput, {nullable:true})
    handoffs?: CspShiftHandoffOrderByRelationAggregateInput;

    @Field(() => CspDisplayProfileOrderByRelationAggregateInput, {nullable:true})
    displayProfiles?: CspDisplayProfileOrderByRelationAggregateInput;

    @Field(() => CspOperationsAuditEventOrderByRelationAggregateInput, {nullable:true})
    auditEvents?: CspOperationsAuditEventOrderByRelationAggregateInput;

    @Field(() => CspPorterPositionOrderByRelationAggregateInput, {nullable:true})
    porterPositions?: CspPorterPositionOrderByRelationAggregateInput;

    @Field(() => CspPorterAssignmentOrderByRelationAggregateInput, {nullable:true})
    porterAssignments?: CspPorterAssignmentOrderByRelationAggregateInput;

    @Field(() => CspPorterWorkCalendarOrderByRelationAggregateInput, {nullable:true})
    porterWorkCalendars?: CspPorterWorkCalendarOrderByRelationAggregateInput;
}
