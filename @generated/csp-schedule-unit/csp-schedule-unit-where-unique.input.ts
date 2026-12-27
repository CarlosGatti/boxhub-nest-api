import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { CspScheduleUnitMemberListRelationFilter } from '../csp-schedule-unit-member/csp-schedule-unit-member-list-relation-filter.input';
import { CspScheduleEmployeeListRelationFilter } from '../csp-schedule-employee/csp-schedule-employee-list-relation-filter.input';
import { CspScheduleTeamListRelationFilter } from '../csp-schedule-team/csp-schedule-team-list-relation-filter.input';
import { CspSchedulePostListRelationFilter } from '../csp-schedule-post/csp-schedule-post-list-relation-filter.input';
import { CspScheduleShiftTemplateListRelationFilter } from '../csp-schedule-shift-template/csp-schedule-shift-template-list-relation-filter.input';
import { CspScheduleCodeListRelationFilter } from '../csp-schedule-code/csp-schedule-code-list-relation-filter.input';
import { CspScheduleRotationListRelationFilter } from '../csp-schedule-rotation/csp-schedule-rotation-list-relation-filter.input';
import { CspCoverageRuleListRelationFilter } from '../csp-coverage-rule/csp-coverage-rule-list-relation-filter.input';
import { CspScheduleMonthListRelationFilter } from '../csp-schedule-month/csp-schedule-month-list-relation-filter.input';
import { CspScheduleImportBatchListRelationFilter } from '../csp-schedule-import-batch/csp-schedule-import-batch-list-relation-filter.input';
import { CspOperationsFacilityNullableRelationFilter } from '../csp-operations-facility/csp-operations-facility-nullable-relation-filter.input';

@InputType()
export class CspScheduleUnitWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    code?: string;

    @Field(() => [CspScheduleUnitWhereInput], {nullable:true})
    AND?: Array<CspScheduleUnitWhereInput>;

    @Field(() => [CspScheduleUnitWhereInput], {nullable:true})
    OR?: Array<CspScheduleUnitWhereInput>;

    @Field(() => [CspScheduleUnitWhereInput], {nullable:true})
    NOT?: Array<CspScheduleUnitWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    name?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    timezone?: StringFilter;

    @Field(() => BoolFilter, {nullable:true})
    allowAdjacentShifts?: BoolFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => CspScheduleUnitMemberListRelationFilter, {nullable:true})
    members?: CspScheduleUnitMemberListRelationFilter;

    @Field(() => CspScheduleEmployeeListRelationFilter, {nullable:true})
    employees?: CspScheduleEmployeeListRelationFilter;

    @Field(() => CspScheduleTeamListRelationFilter, {nullable:true})
    teams?: CspScheduleTeamListRelationFilter;

    @Field(() => CspSchedulePostListRelationFilter, {nullable:true})
    posts?: CspSchedulePostListRelationFilter;

    @Field(() => CspScheduleShiftTemplateListRelationFilter, {nullable:true})
    shiftTemplates?: CspScheduleShiftTemplateListRelationFilter;

    @Field(() => CspScheduleCodeListRelationFilter, {nullable:true})
    scheduleCodes?: CspScheduleCodeListRelationFilter;

    @Field(() => CspScheduleRotationListRelationFilter, {nullable:true})
    rotations?: CspScheduleRotationListRelationFilter;

    @Field(() => CspCoverageRuleListRelationFilter, {nullable:true})
    coverageRules?: CspCoverageRuleListRelationFilter;

    @Field(() => CspScheduleMonthListRelationFilter, {nullable:true})
    months?: CspScheduleMonthListRelationFilter;

    @Field(() => CspScheduleImportBatchListRelationFilter, {nullable:true})
    importBatches?: CspScheduleImportBatchListRelationFilter;

    @Field(() => CspOperationsFacilityNullableRelationFilter, {nullable:true})
    operationsFacility?: CspOperationsFacilityNullableRelationFilter;
}
