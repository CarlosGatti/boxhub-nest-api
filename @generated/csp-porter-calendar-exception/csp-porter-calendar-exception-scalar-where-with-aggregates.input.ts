import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';
import { EnumCspPorterCalendarExceptionTypeWithAggregatesFilter } from '../prisma/enum-csp-porter-calendar-exception-type-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';

@InputType()
export class CspPorterCalendarExceptionScalarWhereWithAggregatesInput {

    @Field(() => [CspPorterCalendarExceptionScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspPorterCalendarExceptionScalarWhereWithAggregatesInput>;

    @Field(() => [CspPorterCalendarExceptionScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspPorterCalendarExceptionScalarWhereWithAggregatesInput>;

    @Field(() => [CspPorterCalendarExceptionScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspPorterCalendarExceptionScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    calendarId?: StringWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    date?: DateTimeWithAggregatesFilter;

    @Field(() => EnumCspPorterCalendarExceptionTypeWithAggregatesFilter, {nullable:true})
    exceptionType?: EnumCspPorterCalendarExceptionTypeWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    reason?: StringNullableWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    createdByUserId?: IntWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;
}
