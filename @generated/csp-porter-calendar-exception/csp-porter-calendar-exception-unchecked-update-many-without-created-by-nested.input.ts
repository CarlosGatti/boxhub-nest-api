import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionCreateWithoutCreatedByInput } from './csp-porter-calendar-exception-create-without-created-by.input';
import { Type } from 'class-transformer';
import { CspPorterCalendarExceptionCreateOrConnectWithoutCreatedByInput } from './csp-porter-calendar-exception-create-or-connect-without-created-by.input';
import { CspPorterCalendarExceptionUpsertWithWhereUniqueWithoutCreatedByInput } from './csp-porter-calendar-exception-upsert-with-where-unique-without-created-by.input';
import { CspPorterCalendarExceptionCreateManyCreatedByInputEnvelope } from './csp-porter-calendar-exception-create-many-created-by-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterCalendarExceptionWhereUniqueInput } from './csp-porter-calendar-exception-where-unique.input';
import { CspPorterCalendarExceptionUpdateWithWhereUniqueWithoutCreatedByInput } from './csp-porter-calendar-exception-update-with-where-unique-without-created-by.input';
import { CspPorterCalendarExceptionUpdateManyWithWhereWithoutCreatedByInput } from './csp-porter-calendar-exception-update-many-with-where-without-created-by.input';
import { CspPorterCalendarExceptionScalarWhereInput } from './csp-porter-calendar-exception-scalar-where.input';

@InputType()
export class CspPorterCalendarExceptionUncheckedUpdateManyWithoutCreatedByNestedInput {

    @Field(() => [CspPorterCalendarExceptionCreateWithoutCreatedByInput], {nullable:true})
    @Type(() => CspPorterCalendarExceptionCreateWithoutCreatedByInput)
    create?: Array<CspPorterCalendarExceptionCreateWithoutCreatedByInput>;

    @Field(() => [CspPorterCalendarExceptionCreateOrConnectWithoutCreatedByInput], {nullable:true})
    @Type(() => CspPorterCalendarExceptionCreateOrConnectWithoutCreatedByInput)
    connectOrCreate?: Array<CspPorterCalendarExceptionCreateOrConnectWithoutCreatedByInput>;

    @Field(() => [CspPorterCalendarExceptionUpsertWithWhereUniqueWithoutCreatedByInput], {nullable:true})
    @Type(() => CspPorterCalendarExceptionUpsertWithWhereUniqueWithoutCreatedByInput)
    upsert?: Array<CspPorterCalendarExceptionUpsertWithWhereUniqueWithoutCreatedByInput>;

    @Field(() => CspPorterCalendarExceptionCreateManyCreatedByInputEnvelope, {nullable:true})
    @Type(() => CspPorterCalendarExceptionCreateManyCreatedByInputEnvelope)
    createMany?: CspPorterCalendarExceptionCreateManyCreatedByInputEnvelope;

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

    @Field(() => [CspPorterCalendarExceptionUpdateWithWhereUniqueWithoutCreatedByInput], {nullable:true})
    @Type(() => CspPorterCalendarExceptionUpdateWithWhereUniqueWithoutCreatedByInput)
    update?: Array<CspPorterCalendarExceptionUpdateWithWhereUniqueWithoutCreatedByInput>;

    @Field(() => [CspPorterCalendarExceptionUpdateManyWithWhereWithoutCreatedByInput], {nullable:true})
    @Type(() => CspPorterCalendarExceptionUpdateManyWithWhereWithoutCreatedByInput)
    updateMany?: Array<CspPorterCalendarExceptionUpdateManyWithWhereWithoutCreatedByInput>;

    @Field(() => [CspPorterCalendarExceptionScalarWhereInput], {nullable:true})
    @Type(() => CspPorterCalendarExceptionScalarWhereInput)
    deleteMany?: Array<CspPorterCalendarExceptionScalarWhereInput>;
}
