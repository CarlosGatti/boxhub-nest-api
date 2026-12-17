import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumCspAbsenceTypeFilter } from '../prisma/enum-csp-absence-type-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { CspScheduleRevisionRelationFilter } from '../csp-schedule-revision/csp-schedule-revision-relation-filter.input';
import { CspScheduleAssignmentRelationFilter } from '../csp-schedule-assignment/csp-schedule-assignment-relation-filter.input';
import { CspScheduleReplacementListRelationFilter } from '../csp-schedule-replacement/csp-schedule-replacement-list-relation-filter.input';

@InputType()
export class CspScheduleAbsenceWhereInput {

    @Field(() => [CspScheduleAbsenceWhereInput], {nullable:true})
    AND?: Array<CspScheduleAbsenceWhereInput>;

    @Field(() => [CspScheduleAbsenceWhereInput], {nullable:true})
    OR?: Array<CspScheduleAbsenceWhereInput>;

    @Field(() => [CspScheduleAbsenceWhereInput], {nullable:true})
    NOT?: Array<CspScheduleAbsenceWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    revisionId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    assignmentId?: StringFilter;

    @Field(() => EnumCspAbsenceTypeFilter, {nullable:true})
    absenceType?: EnumCspAbsenceTypeFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    note?: StringNullableFilter;

    @Field(() => CspScheduleRevisionRelationFilter, {nullable:true})
    revision?: CspScheduleRevisionRelationFilter;

    @Field(() => CspScheduleAssignmentRelationFilter, {nullable:true})
    assignment?: CspScheduleAssignmentRelationFilter;

    @Field(() => CspScheduleReplacementListRelationFilter, {nullable:true})
    replacements?: CspScheduleReplacementListRelationFilter;
}
