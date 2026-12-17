import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentWhereInput } from './csp-schedule-assignment-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { EnumCspAssignmentTypeFilter } from '../prisma/enum-csp-assignment-type-filter.input';
import { CspScheduleRevisionRelationFilter } from '../csp-schedule-revision/csp-schedule-revision-relation-filter.input';
import { CspScheduleEmployeeRelationFilter } from '../csp-schedule-employee/csp-schedule-employee-relation-filter.input';
import { CspSchedulePostNullableRelationFilter } from '../csp-schedule-post/csp-schedule-post-nullable-relation-filter.input';
import { CspScheduleShiftTemplateRelationFilter } from '../csp-schedule-shift-template/csp-schedule-shift-template-relation-filter.input';
import { CspScheduleAbsenceListRelationFilter } from '../csp-schedule-absence/csp-schedule-absence-list-relation-filter.input';
import { CspScheduleReplacementListRelationFilter } from '../csp-schedule-replacement/csp-schedule-replacement-list-relation-filter.input';

@InputType()
export class CspScheduleAssignmentWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => [CspScheduleAssignmentWhereInput], {nullable:true})
    AND?: Array<CspScheduleAssignmentWhereInput>;

    @Field(() => [CspScheduleAssignmentWhereInput], {nullable:true})
    OR?: Array<CspScheduleAssignmentWhereInput>;

    @Field(() => [CspScheduleAssignmentWhereInput], {nullable:true})
    NOT?: Array<CspScheduleAssignmentWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    revisionId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    employeeId?: StringFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    operationalDate?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    startsAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    endsAt?: DateTimeFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    postId?: StringNullableFilter;

    @Field(() => StringFilter, {nullable:true})
    shiftTemplateId?: StringFilter;

    @Field(() => EnumCspAssignmentTypeFilter, {nullable:true})
    assignmentType?: EnumCspAssignmentTypeFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    scheduleCode?: StringNullableFilter;

    @Field(() => CspScheduleRevisionRelationFilter, {nullable:true})
    revision?: CspScheduleRevisionRelationFilter;

    @Field(() => CspScheduleEmployeeRelationFilter, {nullable:true})
    employee?: CspScheduleEmployeeRelationFilter;

    @Field(() => CspSchedulePostNullableRelationFilter, {nullable:true})
    post?: CspSchedulePostNullableRelationFilter;

    @Field(() => CspScheduleShiftTemplateRelationFilter, {nullable:true})
    shiftTemplate?: CspScheduleShiftTemplateRelationFilter;

    @Field(() => CspScheduleAbsenceListRelationFilter, {nullable:true})
    absences?: CspScheduleAbsenceListRelationFilter;

    @Field(() => CspScheduleReplacementListRelationFilter, {nullable:true})
    replacementsAsOriginal?: CspScheduleReplacementListRelationFilter;
}
