import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { CspScheduleUnitRelationFilter } from '../csp-schedule-unit/csp-schedule-unit-relation-filter.input';

@InputType()
export class CspScheduleCodeWhereInput {

    @Field(() => [CspScheduleCodeWhereInput], {nullable:true})
    AND?: Array<CspScheduleCodeWhereInput>;

    @Field(() => [CspScheduleCodeWhereInput], {nullable:true})
    OR?: Array<CspScheduleCodeWhereInput>;

    @Field(() => [CspScheduleCodeWhereInput], {nullable:true})
    NOT?: Array<CspScheduleCodeWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    unitId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    code?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    label?: StringFilter;

    @Field(() => BoolFilter, {nullable:true})
    countsAsWork?: BoolFilter;

    @Field(() => BoolFilter, {nullable:true})
    needsReview?: BoolFilter;

    @Field(() => CspScheduleUnitRelationFilter, {nullable:true})
    unit?: CspScheduleUnitRelationFilter;
}
