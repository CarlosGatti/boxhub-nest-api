import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { BoolWithAggregatesFilter } from '../prisma/bool-with-aggregates-filter.input';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';

@InputType()
export class CspScheduleShiftTemplateScalarWhereWithAggregatesInput {

    @Field(() => [CspScheduleShiftTemplateScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspScheduleShiftTemplateScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleShiftTemplateScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspScheduleShiftTemplateScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleShiftTemplateScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspScheduleShiftTemplateScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    unitId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    code?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    label?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    startTimeLocal?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    endTimeLocal?: StringWithAggregatesFilter;

    @Field(() => BoolWithAggregatesFilter, {nullable:true})
    crossesMidnight?: BoolWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    sortOrder?: IntWithAggregatesFilter;
}
