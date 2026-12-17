import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleEmployeeUnitIdEmployeeNumberCompoundUniqueInput } from './csp-schedule-employee-unit-id-employee-number-compound-unique.input';
import { CspScheduleEmployeeWhereInput } from './csp-schedule-employee-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { CspScheduleUnitRelationFilter } from '../csp-schedule-unit/csp-schedule-unit-relation-filter.input';
import { CspScheduleTeamNullableRelationFilter } from '../csp-schedule-team/csp-schedule-team-nullable-relation-filter.input';
import { CspScheduleUnitMemberNullableRelationFilter } from '../csp-schedule-unit-member/csp-schedule-unit-member-nullable-relation-filter.input';
import { CspScheduleAssignmentListRelationFilter } from '../csp-schedule-assignment/csp-schedule-assignment-list-relation-filter.input';
import { CspScheduleReplacementListRelationFilter } from '../csp-schedule-replacement/csp-schedule-replacement-list-relation-filter.input';

@InputType()
export class CspScheduleEmployeeWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspScheduleEmployeeUnitIdEmployeeNumberCompoundUniqueInput, {nullable:true})
    unitId_employeeNumber?: CspScheduleEmployeeUnitIdEmployeeNumberCompoundUniqueInput;

    @Field(() => [CspScheduleEmployeeWhereInput], {nullable:true})
    AND?: Array<CspScheduleEmployeeWhereInput>;

    @Field(() => [CspScheduleEmployeeWhereInput], {nullable:true})
    OR?: Array<CspScheduleEmployeeWhereInput>;

    @Field(() => [CspScheduleEmployeeWhereInput], {nullable:true})
    NOT?: Array<CspScheduleEmployeeWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    unitId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    employeeNumber?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    badgeId?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    positionCode?: StringNullableFilter;

    @Field(() => StringFilter, {nullable:true})
    displayName?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    teamId?: StringNullableFilter;

    @Field(() => BoolFilter, {nullable:true})
    active?: BoolFilter;

    @Field(() => CspScheduleUnitRelationFilter, {nullable:true})
    unit?: CspScheduleUnitRelationFilter;

    @Field(() => CspScheduleTeamNullableRelationFilter, {nullable:true})
    team?: CspScheduleTeamNullableRelationFilter;

    @Field(() => CspScheduleUnitMemberNullableRelationFilter, {nullable:true})
    member?: CspScheduleUnitMemberNullableRelationFilter;

    @Field(() => CspScheduleAssignmentListRelationFilter, {nullable:true})
    assignments?: CspScheduleAssignmentListRelationFilter;

    @Field(() => CspScheduleReplacementListRelationFilter, {nullable:true})
    replacementsAsCover?: CspScheduleReplacementListRelationFilter;
}
