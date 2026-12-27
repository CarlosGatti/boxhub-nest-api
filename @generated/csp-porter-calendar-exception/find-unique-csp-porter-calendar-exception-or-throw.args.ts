import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterCalendarExceptionWhereUniqueInput } from './csp-porter-calendar-exception-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCspPorterCalendarExceptionOrThrowArgs {

    @Field(() => CspPorterCalendarExceptionWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterCalendarExceptionWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterCalendarExceptionWhereUniqueInput, 'id' | 'calendarId_date'>;
}
