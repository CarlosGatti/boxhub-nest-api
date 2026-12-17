import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspScheduleMonthOrderByWithRelationInput } from '../csp-schedule-month/csp-schedule-month-order-by-with-relation.input';
import { UserOrderByWithRelationInput } from '../user/user-order-by-with-relation.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionOrderByRelationAggregateInput } from './csp-schedule-revision-order-by-relation-aggregate.input';
import { CspScheduleAssignmentOrderByRelationAggregateInput } from '../csp-schedule-assignment/csp-schedule-assignment-order-by-relation-aggregate.input';
import { CspScheduleAbsenceOrderByRelationAggregateInput } from '../csp-schedule-absence/csp-schedule-absence-order-by-relation-aggregate.input';
import { CspScheduleReplacementOrderByRelationAggregateInput } from '../csp-schedule-replacement/csp-schedule-replacement-order-by-relation-aggregate.input';
import { CspScheduleAuditEventOrderByRelationAggregateInput } from '../csp-schedule-audit-event/csp-schedule-audit-event-order-by-relation-aggregate.input';
import { CspScheduleIdempotencyOrderByRelationAggregateInput } from '../csp-schedule-idempotency/csp-schedule-idempotency-order-by-relation-aggregate.input';

@InputType()
export class CspScheduleRevisionOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    scheduleMonthId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    version?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    status?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    lockVersion?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdByUserId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    publishedAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    publishReason?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    parentRevisionId?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    correctionNote?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => CspScheduleMonthOrderByWithRelationInput, {nullable:true})
    scheduleMonth?: CspScheduleMonthOrderByWithRelationInput;

    @Field(() => UserOrderByWithRelationInput, {nullable:true})
    @Type(() => UserOrderByWithRelationInput)
    createdBy?: UserOrderByWithRelationInput;

    @Field(() => CspScheduleRevisionOrderByWithRelationInput, {nullable:true})
    parentRevision?: CspScheduleRevisionOrderByWithRelationInput;

    @Field(() => CspScheduleRevisionOrderByRelationAggregateInput, {nullable:true})
    childRevisions?: CspScheduleRevisionOrderByRelationAggregateInput;

    @Field(() => CspScheduleAssignmentOrderByRelationAggregateInput, {nullable:true})
    assignments?: CspScheduleAssignmentOrderByRelationAggregateInput;

    @Field(() => CspScheduleAbsenceOrderByRelationAggregateInput, {nullable:true})
    absences?: CspScheduleAbsenceOrderByRelationAggregateInput;

    @Field(() => CspScheduleReplacementOrderByRelationAggregateInput, {nullable:true})
    replacements?: CspScheduleReplacementOrderByRelationAggregateInput;

    @Field(() => CspScheduleAuditEventOrderByRelationAggregateInput, {nullable:true})
    auditEvents?: CspScheduleAuditEventOrderByRelationAggregateInput;

    @Field(() => CspScheduleMonthOrderByWithRelationInput, {nullable:true})
    publishedForMonth?: CspScheduleMonthOrderByWithRelationInput;

    @Field(() => CspScheduleIdempotencyOrderByRelationAggregateInput, {nullable:true})
    idempotencyKeys?: CspScheduleIdempotencyOrderByRelationAggregateInput;
}
