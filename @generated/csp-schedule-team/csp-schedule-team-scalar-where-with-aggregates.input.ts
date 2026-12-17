import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';

@InputType()
export class CspScheduleTeamScalarWhereWithAggregatesInput {

    @Field(() => [CspScheduleTeamScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspScheduleTeamScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleTeamScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspScheduleTeamScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleTeamScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspScheduleTeamScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    unitId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    code?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    label?: StringWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    sortOrder?: IntWithAggregatesFilter;
}
