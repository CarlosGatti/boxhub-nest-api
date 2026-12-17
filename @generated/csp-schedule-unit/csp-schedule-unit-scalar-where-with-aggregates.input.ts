import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { BoolWithAggregatesFilter } from '../prisma/bool-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';

@InputType()
export class CspScheduleUnitScalarWhereWithAggregatesInput {

    @Field(() => [CspScheduleUnitScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspScheduleUnitScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleUnitScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspScheduleUnitScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleUnitScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspScheduleUnitScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    code?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    name?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    timezone?: StringWithAggregatesFilter;

    @Field(() => BoolWithAggregatesFilter, {nullable:true})
    allowAdjacentShifts?: BoolWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    updatedAt?: DateTimeWithAggregatesFilter;
}
