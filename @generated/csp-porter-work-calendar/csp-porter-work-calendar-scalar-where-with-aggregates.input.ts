import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { JsonWithAggregatesFilter } from '../prisma/json-with-aggregates-filter.input';
import { BoolWithAggregatesFilter } from '../prisma/bool-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';

@InputType()
export class CspPorterWorkCalendarScalarWhereWithAggregatesInput {

    @Field(() => [CspPorterWorkCalendarScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspPorterWorkCalendarScalarWhereWithAggregatesInput>;

    @Field(() => [CspPorterWorkCalendarScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspPorterWorkCalendarScalarWhereWithAggregatesInput>;

    @Field(() => [CspPorterWorkCalendarScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspPorterWorkCalendarScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    facilityId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    label?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    timezone?: StringWithAggregatesFilter;

    @Field(() => JsonWithAggregatesFilter, {nullable:true})
    configuredWorkdays?: JsonWithAggregatesFilter;

    @Field(() => BoolWithAggregatesFilter, {nullable:true})
    active?: BoolWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    updatedAt?: DateTimeWithAggregatesFilter;
}
