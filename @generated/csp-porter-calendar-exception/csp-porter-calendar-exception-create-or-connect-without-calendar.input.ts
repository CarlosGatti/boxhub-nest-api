import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterCalendarExceptionWhereUniqueInput } from './csp-porter-calendar-exception-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterCalendarExceptionCreateWithoutCalendarInput } from './csp-porter-calendar-exception-create-without-calendar.input';

@InputType()
export class CspPorterCalendarExceptionCreateOrConnectWithoutCalendarInput {

    @Field(() => CspPorterCalendarExceptionWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterCalendarExceptionWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterCalendarExceptionWhereUniqueInput, 'id' | 'calendarId_date'>;

    @Field(() => CspPorterCalendarExceptionCreateWithoutCalendarInput, {nullable:false})
    @Type(() => CspPorterCalendarExceptionCreateWithoutCalendarInput)
    create!: CspPorterCalendarExceptionCreateWithoutCalendarInput;
}
