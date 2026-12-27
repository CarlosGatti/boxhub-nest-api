import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { EnumCspPorterCalendarExceptionTypeFilter } from '../prisma/enum-csp-porter-calendar-exception-type-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { IntFilter } from '../prisma/int-filter.input';

@InputType()
export class CspPorterCalendarExceptionScalarWhereInput {

    @Field(() => [CspPorterCalendarExceptionScalarWhereInput], {nullable:true})
    AND?: Array<CspPorterCalendarExceptionScalarWhereInput>;

    @Field(() => [CspPorterCalendarExceptionScalarWhereInput], {nullable:true})
    OR?: Array<CspPorterCalendarExceptionScalarWhereInput>;

    @Field(() => [CspPorterCalendarExceptionScalarWhereInput], {nullable:true})
    NOT?: Array<CspPorterCalendarExceptionScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    calendarId?: StringFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    date?: DateTimeFilter;

    @Field(() => EnumCspPorterCalendarExceptionTypeFilter, {nullable:true})
    exceptionType?: EnumCspPorterCalendarExceptionTypeFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    reason?: StringNullableFilter;

    @Field(() => IntFilter, {nullable:true})
    createdByUserId?: IntFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;
}
