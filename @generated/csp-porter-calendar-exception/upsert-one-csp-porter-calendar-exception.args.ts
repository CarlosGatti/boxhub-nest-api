import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterCalendarExceptionWhereUniqueInput } from './csp-porter-calendar-exception-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterCalendarExceptionCreateInput } from './csp-porter-calendar-exception-create.input';
import { CspPorterCalendarExceptionUpdateInput } from './csp-porter-calendar-exception-update.input';

@ArgsType()
export class UpsertOneCspPorterCalendarExceptionArgs {

    @Field(() => CspPorterCalendarExceptionWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterCalendarExceptionWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterCalendarExceptionWhereUniqueInput, 'id' | 'calendarId_date'>;

    @Field(() => CspPorterCalendarExceptionCreateInput, {nullable:false})
    @Type(() => CspPorterCalendarExceptionCreateInput)
    create!: CspPorterCalendarExceptionCreateInput;

    @Field(() => CspPorterCalendarExceptionUpdateInput, {nullable:false})
    @Type(() => CspPorterCalendarExceptionUpdateInput)
    update!: CspPorterCalendarExceptionUpdateInput;
}
