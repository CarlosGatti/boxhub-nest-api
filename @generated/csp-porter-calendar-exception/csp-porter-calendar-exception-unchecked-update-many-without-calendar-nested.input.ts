import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionCreateWithoutCalendarInput } from './csp-porter-calendar-exception-create-without-calendar.input';
import { Type } from 'class-transformer';
import { CspPorterCalendarExceptionCreateOrConnectWithoutCalendarInput } from './csp-porter-calendar-exception-create-or-connect-without-calendar.input';
import { CspPorterCalendarExceptionUpsertWithWhereUniqueWithoutCalendarInput } from './csp-porter-calendar-exception-upsert-with-where-unique-without-calendar.input';
import { CspPorterCalendarExceptionCreateManyCalendarInputEnvelope } from './csp-porter-calendar-exception-create-many-calendar-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterCalendarExceptionWhereUniqueInput } from './csp-porter-calendar-exception-where-unique.input';
import { CspPorterCalendarExceptionUpdateWithWhereUniqueWithoutCalendarInput } from './csp-porter-calendar-exception-update-with-where-unique-without-calendar.input';
import { CspPorterCalendarExceptionUpdateManyWithWhereWithoutCalendarInput } from './csp-porter-calendar-exception-update-many-with-where-without-calendar.input';
import { CspPorterCalendarExceptionScalarWhereInput } from './csp-porter-calendar-exception-scalar-where.input';

@InputType()
export class CspPorterCalendarExceptionUncheckedUpdateManyWithoutCalendarNestedInput {

    @Field(() => [CspPorterCalendarExceptionCreateWithoutCalendarInput], {nullable:true})
    @Type(() => CspPorterCalendarExceptionCreateWithoutCalendarInput)
    create?: Array<CspPorterCalendarExceptionCreateWithoutCalendarInput>;

    @Field(() => [CspPorterCalendarExceptionCreateOrConnectWithoutCalendarInput], {nullable:true})
    @Type(() => CspPorterCalendarExceptionCreateOrConnectWithoutCalendarInput)
    connectOrCreate?: Array<CspPorterCalendarExceptionCreateOrConnectWithoutCalendarInput>;

    @Field(() => [CspPorterCalendarExceptionUpsertWithWhereUniqueWithoutCalendarInput], {nullable:true})
    @Type(() => CspPorterCalendarExceptionUpsertWithWhereUniqueWithoutCalendarInput)
    upsert?: Array<CspPorterCalendarExceptionUpsertWithWhereUniqueWithoutCalendarInput>;

    @Field(() => CspPorterCalendarExceptionCreateManyCalendarInputEnvelope, {nullable:true})
    @Type(() => CspPorterCalendarExceptionCreateManyCalendarInputEnvelope)
    createMany?: CspPorterCalendarExceptionCreateManyCalendarInputEnvelope;

    @Field(() => [CspPorterCalendarExceptionWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterCalendarExceptionWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspPorterCalendarExceptionWhereUniqueInput, 'id' | 'calendarId_date'>>;

    @Field(() => [CspPorterCalendarExceptionWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterCalendarExceptionWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspPorterCalendarExceptionWhereUniqueInput, 'id' | 'calendarId_date'>>;

    @Field(() => [CspPorterCalendarExceptionWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterCalendarExceptionWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspPorterCalendarExceptionWhereUniqueInput, 'id' | 'calendarId_date'>>;

    @Field(() => [CspPorterCalendarExceptionWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterCalendarExceptionWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspPorterCalendarExceptionWhereUniqueInput, 'id' | 'calendarId_date'>>;

    @Field(() => [CspPorterCalendarExceptionUpdateWithWhereUniqueWithoutCalendarInput], {nullable:true})
    @Type(() => CspPorterCalendarExceptionUpdateWithWhereUniqueWithoutCalendarInput)
    update?: Array<CspPorterCalendarExceptionUpdateWithWhereUniqueWithoutCalendarInput>;

    @Field(() => [CspPorterCalendarExceptionUpdateManyWithWhereWithoutCalendarInput], {nullable:true})
    @Type(() => CspPorterCalendarExceptionUpdateManyWithWhereWithoutCalendarInput)
    updateMany?: Array<CspPorterCalendarExceptionUpdateManyWithWhereWithoutCalendarInput>;

    @Field(() => [CspPorterCalendarExceptionScalarWhereInput], {nullable:true})
    @Type(() => CspPorterCalendarExceptionScalarWhereInput)
    deleteMany?: Array<CspPorterCalendarExceptionScalarWhereInput>;
}
