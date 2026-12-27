import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterCalendarExceptionWhereUniqueInput } from './csp-porter-calendar-exception-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterCalendarExceptionUpdateWithoutCreatedByInput } from './csp-porter-calendar-exception-update-without-created-by.input';

@InputType()
export class CspPorterCalendarExceptionUpdateWithWhereUniqueWithoutCreatedByInput {

    @Field(() => CspPorterCalendarExceptionWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterCalendarExceptionWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterCalendarExceptionWhereUniqueInput, 'id' | 'calendarId_date'>;

    @Field(() => CspPorterCalendarExceptionUpdateWithoutCreatedByInput, {nullable:false})
    @Type(() => CspPorterCalendarExceptionUpdateWithoutCreatedByInput)
    data!: CspPorterCalendarExceptionUpdateWithoutCreatedByInput;
}
