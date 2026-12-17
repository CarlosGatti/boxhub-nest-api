import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspSchedulePostUnitIdCodeCompoundUniqueInput } from './csp-schedule-post-unit-id-code-compound-unique.input';
import { CspSchedulePostWhereInput } from './csp-schedule-post-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { CspScheduleUnitRelationFilter } from '../csp-schedule-unit/csp-schedule-unit-relation-filter.input';
import { CspCoverageRuleListRelationFilter } from '../csp-coverage-rule/csp-coverage-rule-list-relation-filter.input';
import { CspScheduleAssignmentListRelationFilter } from '../csp-schedule-assignment/csp-schedule-assignment-list-relation-filter.input';

@InputType()
export class CspSchedulePostWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspSchedulePostUnitIdCodeCompoundUniqueInput, {nullable:true})
    unitId_code?: CspSchedulePostUnitIdCodeCompoundUniqueInput;

    @Field(() => [CspSchedulePostWhereInput], {nullable:true})
    AND?: Array<CspSchedulePostWhereInput>;

    @Field(() => [CspSchedulePostWhereInput], {nullable:true})
    OR?: Array<CspSchedulePostWhereInput>;

    @Field(() => [CspSchedulePostWhereInput], {nullable:true})
    NOT?: Array<CspSchedulePostWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    unitId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    code?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    label?: StringFilter;

    @Field(() => CspScheduleUnitRelationFilter, {nullable:true})
    unit?: CspScheduleUnitRelationFilter;

    @Field(() => CspCoverageRuleListRelationFilter, {nullable:true})
    coverageRules?: CspCoverageRuleListRelationFilter;

    @Field(() => CspScheduleAssignmentListRelationFilter, {nullable:true})
    assignments?: CspScheduleAssignmentListRelationFilter;
}
