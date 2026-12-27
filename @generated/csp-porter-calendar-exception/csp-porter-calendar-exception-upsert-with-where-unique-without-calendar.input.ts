import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterCalendarExceptionWhereUniqueInput } from './csp-porter-calendar-exception-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterCalendarExceptionUpdateWithoutCalendarInput } from './csp-porter-calendar-exception-update-without-calendar.input';
import { CspPorterCalendarExceptionCreateWithoutCalendarInput } from './csp-porter-calendar-exception-create-without-calendar.input';

@InputType()
export class CspPorterCalendarExceptionUpsertWithWhereUniqueWithoutCalendarInput {

    @Field(() => CspPorterCalendarExceptionWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterCalendarExceptionWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterCalendarExceptionWhereUniqueInput, 'id' | 'calendarId_date'>;

    @Field(() => CspPorterCalendarExceptionUpdateWithoutCalendarInput, {nullable:false})
    @Type(() => CspPorterCalendarExceptionUpdateWithoutCalendarInput)
    update!: CspPorterCalendarExceptionUpdateWithoutCalendarInput;

    @Field(() => CspPorterCalendarExceptionCreateWithoutCalendarInput, {nullable:false})
    @Type(() => CspPorterCalendarExceptionCreateWithoutCalendarInput)
    create!: CspPorterCalendarExceptionCreateWithoutCalendarInput;
}
