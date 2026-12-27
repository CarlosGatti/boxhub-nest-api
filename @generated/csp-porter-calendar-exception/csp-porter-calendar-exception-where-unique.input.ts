import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionCalendarIdDateCompoundUniqueInput } from './csp-porter-calendar-exception-calendar-id-date-compound-unique.input';
import { CspPorterCalendarExceptionWhereInput } from './csp-porter-calendar-exception-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { EnumCspPorterCalendarExceptionTypeFilter } from '../prisma/enum-csp-porter-calendar-exception-type-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { CspPorterWorkCalendarRelationFilter } from '../csp-porter-work-calendar/csp-porter-work-calendar-relation-filter.input';
import { UserRelationFilter } from '../user/user-relation-filter.input';
import { Type } from 'class-transformer';

@InputType()
export class CspPorterCalendarExceptionWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspPorterCalendarExceptionCalendarIdDateCompoundUniqueInput, {nullable:true})
    calendarId_date?: CspPorterCalendarExceptionCalendarIdDateCompoundUniqueInput;

    @Field(() => [CspPorterCalendarExceptionWhereInput], {nullable:true})
    AND?: Array<CspPorterCalendarExceptionWhereInput>;

    @Field(() => [CspPorterCalendarExceptionWhereInput], {nullable:true})
    OR?: Array<CspPorterCalendarExceptionWhereInput>;

    @Field(() => [CspPorterCalendarExceptionWhereInput], {nullable:true})
    NOT?: Array<CspPorterCalendarExceptionWhereInput>;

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

    @Field(() => CspPorterWorkCalendarRelationFilter, {nullable:true})
    calendar?: CspPorterWorkCalendarRelationFilter;

    @Field(() => UserRelationFilter, {nullable:true})
    @Type(() => UserRelationFilter)
    createdBy?: UserRelationFilter;
}
