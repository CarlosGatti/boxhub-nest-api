import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspCoverageRuleWhereInput } from './csp-coverage-rule-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { CspScheduleUnitRelationFilter } from '../csp-schedule-unit/csp-schedule-unit-relation-filter.input';
import { CspSchedulePostRelationFilter } from '../csp-schedule-post/csp-schedule-post-relation-filter.input';
import { CspScheduleShiftTemplateRelationFilter } from '../csp-schedule-shift-template/csp-schedule-shift-template-relation-filter.input';

@InputType()
export class CspCoverageRuleWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => [CspCoverageRuleWhereInput], {nullable:true})
    AND?: Array<CspCoverageRuleWhereInput>;

    @Field(() => [CspCoverageRuleWhereInput], {nullable:true})
    OR?: Array<CspCoverageRuleWhereInput>;

    @Field(() => [CspCoverageRuleWhereInput], {nullable:true})
    NOT?: Array<CspCoverageRuleWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    unitId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    postId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    shiftTemplateId?: StringFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    weekday?: IntNullableFilter;

    @Field(() => IntFilter, {nullable:true})
    requiredCount?: IntFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    effectiveFrom?: DateTimeFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    effectiveTo?: DateTimeNullableFilter;

    @Field(() => BoolFilter, {nullable:true})
    needsReview?: BoolFilter;

    @Field(() => IntFilter, {nullable:true})
    version?: IntFilter;

    @Field(() => CspScheduleUnitRelationFilter, {nullable:true})
    unit?: CspScheduleUnitRelationFilter;

    @Field(() => CspSchedulePostRelationFilter, {nullable:true})
    post?: CspSchedulePostRelationFilter;

    @Field(() => CspScheduleShiftTemplateRelationFilter, {nullable:true})
    shiftTemplate?: CspScheduleShiftTemplateRelationFilter;
}
