import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionCreateWithoutCreatedByInput } from './csp-porter-calendar-exception-create-without-created-by.input';
import { Type } from 'class-transformer';
import { CspPorterCalendarExceptionCreateOrConnectWithoutCreatedByInput } from './csp-porter-calendar-exception-create-or-connect-without-created-by.input';
import { CspPorterCalendarExceptionCreateManyCreatedByInputEnvelope } from './csp-porter-calendar-exception-create-many-created-by-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterCalendarExceptionWhereUniqueInput } from './csp-porter-calendar-exception-where-unique.input';

@InputType()
export class CspPorterCalendarExceptionUncheckedCreateNestedManyWithoutCreatedByInput {

    @Field(() => [CspPorterCalendarExceptionCreateWithoutCreatedByInput], {nullable:true})
    @Type(() => CspPorterCalendarExceptionCreateWithoutCreatedByInput)
    create?: Array<CspPorterCalendarExceptionCreateWithoutCreatedByInput>;

    @Field(() => [CspPorterCalendarExceptionCreateOrConnectWithoutCreatedByInput], {nullable:true})
    @Type(() => CspPorterCalendarExceptionCreateOrConnectWithoutCreatedByInput)
    connectOrCreate?: Array<CspPorterCalendarExceptionCreateOrConnectWithoutCreatedByInput>;

    @Field(() => CspPorterCalendarExceptionCreateManyCreatedByInputEnvelope, {nullable:true})
    @Type(() => CspPorterCalendarExceptionCreateManyCreatedByInputEnvelope)
    createMany?: CspPorterCalendarExceptionCreateManyCreatedByInputEnvelope;

    @Field(() => [CspPorterCalendarExceptionWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterCalendarExceptionWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspPorterCalendarExceptionWhereUniqueInput, 'id' | 'calendarId_date'>>;
}
