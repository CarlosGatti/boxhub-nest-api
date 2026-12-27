import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionUpdateInput } from './csp-porter-calendar-exception-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspPorterCalendarExceptionWhereUniqueInput } from './csp-porter-calendar-exception-where-unique.input';

@ArgsType()
export class UpdateOneCspPorterCalendarExceptionArgs {

    @Field(() => CspPorterCalendarExceptionUpdateInput, {nullable:false})
    @Type(() => CspPorterCalendarExceptionUpdateInput)
    data!: CspPorterCalendarExceptionUpdateInput;

    @Field(() => CspPorterCalendarExceptionWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterCalendarExceptionWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterCalendarExceptionWhereUniqueInput, 'id' | 'calendarId_date'>;
}
