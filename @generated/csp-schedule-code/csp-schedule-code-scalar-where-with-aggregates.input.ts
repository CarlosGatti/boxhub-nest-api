import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { BoolWithAggregatesFilter } from '../prisma/bool-with-aggregates-filter.input';

@InputType()
export class CspScheduleCodeScalarWhereWithAggregatesInput {

    @Field(() => [CspScheduleCodeScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspScheduleCodeScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleCodeScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspScheduleCodeScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleCodeScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspScheduleCodeScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    unitId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    code?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    label?: StringWithAggregatesFilter;

    @Field(() => BoolWithAggregatesFilter, {nullable:true})
    countsAsWork?: BoolWithAggregatesFilter;

    @Field(() => BoolWithAggregatesFilter, {nullable:true})
    needsReview?: BoolWithAggregatesFilter;
}
