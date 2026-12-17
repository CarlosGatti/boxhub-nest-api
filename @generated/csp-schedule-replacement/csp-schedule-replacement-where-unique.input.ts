import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleReplacementWhereInput } from './csp-schedule-replacement-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { CspScheduleRevisionRelationFilter } from '../csp-schedule-revision/csp-schedule-revision-relation-filter.input';
import { CspScheduleAbsenceRelationFilter } from '../csp-schedule-absence/csp-schedule-absence-relation-filter.input';
import { CspScheduleAssignmentRelationFilter } from '../csp-schedule-assignment/csp-schedule-assignment-relation-filter.input';
import { CspScheduleEmployeeRelationFilter } from '../csp-schedule-employee/csp-schedule-employee-relation-filter.input';

@InputType()
export class CspScheduleReplacementWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => [CspScheduleReplacementWhereInput], {nullable:true})
    AND?: Array<CspScheduleReplacementWhereInput>;

    @Field(() => [CspScheduleReplacementWhereInput], {nullable:true})
    OR?: Array<CspScheduleReplacementWhereInput>;

    @Field(() => [CspScheduleReplacementWhereInput], {nullable:true})
    NOT?: Array<CspScheduleReplacementWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    revisionId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    absenceId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    originalAssignmentId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    coverEmployeeId?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    coverAssignmentId?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    note?: StringNullableFilter;

    @Field(() => CspScheduleRevisionRelationFilter, {nullable:true})
    revision?: CspScheduleRevisionRelationFilter;

    @Field(() => CspScheduleAbsenceRelationFilter, {nullable:true})
    absence?: CspScheduleAbsenceRelationFilter;

    @Field(() => CspScheduleAssignmentRelationFilter, {nullable:true})
    originalAssignment?: CspScheduleAssignmentRelationFilter;

    @Field(() => CspScheduleEmployeeRelationFilter, {nullable:true})
    coverEmployee?: CspScheduleEmployeeRelationFilter;
}
