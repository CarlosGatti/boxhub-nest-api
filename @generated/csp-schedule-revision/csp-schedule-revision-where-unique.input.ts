import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionScheduleMonthIdVersionCompoundUniqueInput } from './csp-schedule-revision-schedule-month-id-version-compound-unique.input';
import { CspScheduleRevisionWhereInput } from './csp-schedule-revision-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { EnumCspScheduleRevisionStatusFilter } from '../prisma/enum-csp-schedule-revision-status-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { CspScheduleMonthRelationFilter } from '../csp-schedule-month/csp-schedule-month-relation-filter.input';
import { UserRelationFilter } from '../user/user-relation-filter.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionNullableRelationFilter } from './csp-schedule-revision-nullable-relation-filter.input';
import { CspScheduleRevisionListRelationFilter } from './csp-schedule-revision-list-relation-filter.input';
import { CspScheduleAssignmentListRelationFilter } from '../csp-schedule-assignment/csp-schedule-assignment-list-relation-filter.input';
import { CspScheduleAbsenceListRelationFilter } from '../csp-schedule-absence/csp-schedule-absence-list-relation-filter.input';
import { CspScheduleReplacementListRelationFilter } from '../csp-schedule-replacement/csp-schedule-replacement-list-relation-filter.input';
import { CspScheduleAuditEventListRelationFilter } from '../csp-schedule-audit-event/csp-schedule-audit-event-list-relation-filter.input';
import { CspScheduleMonthNullableRelationFilter } from '../csp-schedule-month/csp-schedule-month-nullable-relation-filter.input';
import { CspScheduleIdempotencyListRelationFilter } from '../csp-schedule-idempotency/csp-schedule-idempotency-list-relation-filter.input';

@InputType()
export class CspScheduleRevisionWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspScheduleRevisionScheduleMonthIdVersionCompoundUniqueInput, {nullable:true})
    scheduleMonthId_version?: CspScheduleRevisionScheduleMonthIdVersionCompoundUniqueInput;

    @Field(() => [CspScheduleRevisionWhereInput], {nullable:true})
    AND?: Array<CspScheduleRevisionWhereInput>;

    @Field(() => [CspScheduleRevisionWhereInput], {nullable:true})
    OR?: Array<CspScheduleRevisionWhereInput>;

    @Field(() => [CspScheduleRevisionWhereInput], {nullable:true})
    NOT?: Array<CspScheduleRevisionWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    scheduleMonthId?: StringFilter;

    @Field(() => IntFilter, {nullable:true})
    version?: IntFilter;

    @Field(() => EnumCspScheduleRevisionStatusFilter, {nullable:true})
    status?: EnumCspScheduleRevisionStatusFilter;

    @Field(() => IntFilter, {nullable:true})
    lockVersion?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    createdByUserId?: IntFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    publishedAt?: DateTimeNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    publishReason?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    parentRevisionId?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    correctionNote?: StringNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => CspScheduleMonthRelationFilter, {nullable:true})
    scheduleMonth?: CspScheduleMonthRelationFilter;

    @Field(() => UserRelationFilter, {nullable:true})
    @Type(() => UserRelationFilter)
    createdBy?: UserRelationFilter;

    @Field(() => CspScheduleRevisionNullableRelationFilter, {nullable:true})
    parentRevision?: CspScheduleRevisionNullableRelationFilter;

    @Field(() => CspScheduleRevisionListRelationFilter, {nullable:true})
    childRevisions?: CspScheduleRevisionListRelationFilter;

    @Field(() => CspScheduleAssignmentListRelationFilter, {nullable:true})
    assignments?: CspScheduleAssignmentListRelationFilter;

    @Field(() => CspScheduleAbsenceListRelationFilter, {nullable:true})
    absences?: CspScheduleAbsenceListRelationFilter;

    @Field(() => CspScheduleReplacementListRelationFilter, {nullable:true})
    replacements?: CspScheduleReplacementListRelationFilter;

    @Field(() => CspScheduleAuditEventListRelationFilter, {nullable:true})
    auditEvents?: CspScheduleAuditEventListRelationFilter;

    @Field(() => CspScheduleMonthNullableRelationFilter, {nullable:true})
    publishedForMonth?: CspScheduleMonthNullableRelationFilter;

    @Field(() => CspScheduleIdempotencyListRelationFilter, {nullable:true})
    idempotencyKeys?: CspScheduleIdempotencyListRelationFilter;
}
