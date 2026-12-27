import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterCalendarExceptionWhereUniqueInput } from './csp-porter-calendar-exception-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterCalendarExceptionCreateWithoutCreatedByInput } from './csp-porter-calendar-exception-create-without-created-by.input';

@InputType()
export class CspPorterCalendarExceptionCreateOrConnectWithoutCreatedByInput {

    @Field(() => CspPorterCalendarExceptionWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterCalendarExceptionWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterCalendarExceptionWhereUniqueInput, 'id' | 'calendarId_date'>;

    @Field(() => CspPorterCalendarExceptionCreateWithoutCreatedByInput, {nullable:false})
    @Type(() => CspPorterCalendarExceptionCreateWithoutCreatedByInput)
    create!: CspPorterCalendarExceptionCreateWithoutCreatedByInput;
}
