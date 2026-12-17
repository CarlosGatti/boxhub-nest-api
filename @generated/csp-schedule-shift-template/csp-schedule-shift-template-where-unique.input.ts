import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleShiftTemplateUnitIdCodeCompoundUniqueInput } from './csp-schedule-shift-template-unit-id-code-compound-unique.input';
import { CspScheduleShiftTemplateWhereInput } from './csp-schedule-shift-template-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { CspScheduleUnitRelationFilter } from '../csp-schedule-unit/csp-schedule-unit-relation-filter.input';
import { CspCoverageRuleListRelationFilter } from '../csp-coverage-rule/csp-coverage-rule-list-relation-filter.input';
import { CspScheduleAssignmentListRelationFilter } from '../csp-schedule-assignment/csp-schedule-assignment-list-relation-filter.input';

@InputType()
export class CspScheduleShiftTemplateWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspScheduleShiftTemplateUnitIdCodeCompoundUniqueInput, {nullable:true})
    unitId_code?: CspScheduleShiftTemplateUnitIdCodeCompoundUniqueInput;

    @Field(() => [CspScheduleShiftTemplateWhereInput], {nullable:true})
    AND?: Array<CspScheduleShiftTemplateWhereInput>;

    @Field(() => [CspScheduleShiftTemplateWhereInput], {nullable:true})
    OR?: Array<CspScheduleShiftTemplateWhereInput>;

    @Field(() => [CspScheduleShiftTemplateWhereInput], {nullable:true})
    NOT?: Array<CspScheduleShiftTemplateWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    unitId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    code?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    label?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    startTimeLocal?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    endTimeLocal?: StringFilter;

    @Field(() => BoolFilter, {nullable:true})
    crossesMidnight?: BoolFilter;

    @Field(() => IntFilter, {nullable:true})
    sortOrder?: IntFilter;

    @Field(() => CspScheduleUnitRelationFilter, {nullable:true})
    unit?: CspScheduleUnitRelationFilter;

    @Field(() => CspCoverageRuleListRelationFilter, {nullable:true})
    coverageRules?: CspCoverageRuleListRelationFilter;

    @Field(() => CspScheduleAssignmentListRelationFilter, {nullable:true})
    assignments?: CspScheduleAssignmentListRelationFilter;
}
