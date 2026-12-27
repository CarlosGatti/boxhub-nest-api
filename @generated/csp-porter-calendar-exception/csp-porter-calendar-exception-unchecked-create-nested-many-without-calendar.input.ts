import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionCreateWithoutCalendarInput } from './csp-porter-calendar-exception-create-without-calendar.input';
import { Type } from 'class-transformer';
import { CspPorterCalendarExceptionCreateOrConnectWithoutCalendarInput } from './csp-porter-calendar-exception-create-or-connect-without-calendar.input';
import { CspPorterCalendarExceptionCreateManyCalendarInputEnvelope } from './csp-porter-calendar-exception-create-many-calendar-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterCalendarExceptionWhereUniqueInput } from './csp-porter-calendar-exception-where-unique.input';

@InputType()
export class CspPorterCalendarExceptionUncheckedCreateNestedManyWithoutCalendarInput {

    @Field(() => [CspPorterCalendarExceptionCreateWithoutCalendarInput], {nullable:true})
    @Type(() => CspPorterCalendarExceptionCreateWithoutCalendarInput)
    create?: Array<CspPorterCalendarExceptionCreateWithoutCalendarInput>;

    @Field(() => [CspPorterCalendarExceptionCreateOrConnectWithoutCalendarInput], {nullable:true})
    @Type(() => CspPorterCalendarExceptionCreateOrConnectWithoutCalendarInput)
    connectOrCreate?: Array<CspPorterCalendarExceptionCreateOrConnectWithoutCalendarInput>;

    @Field(() => CspPorterCalendarExceptionCreateManyCalendarInputEnvelope, {nullable:true})
    @Type(() => CspPorterCalendarExceptionCreateManyCalendarInputEnvelope)
    createMany?: CspPorterCalendarExceptionCreateManyCalendarInputEnvelope;

    @Field(() => [CspPorterCalendarExceptionWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterCalendarExceptionWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspPorterCalendarExceptionWhereUniqueInput, 'id' | 'calendarId_date'>>;
}
