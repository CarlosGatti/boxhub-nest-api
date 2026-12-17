import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';

@InputType()
export class CspSchedulePostScalarWhereWithAggregatesInput {

    @Field(() => [CspSchedulePostScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspSchedulePostScalarWhereWithAggregatesInput>;

    @Field(() => [CspSchedulePostScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspSchedulePostScalarWhereWithAggregatesInput>;

    @Field(() => [CspSchedulePostScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspSchedulePostScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    unitId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    code?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    label?: StringWithAggregatesFilter;
}
