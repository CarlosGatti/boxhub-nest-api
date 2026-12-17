import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateWithoutCreatedByInput } from './csp-schedule-revision-create-without-created-by.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateOrConnectWithoutCreatedByInput } from './csp-schedule-revision-create-or-connect-without-created-by.input';
import { CspScheduleRevisionCreateManyCreatedByInputEnvelope } from './csp-schedule-revision-create-many-created-by-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';

@InputType()
export class CspScheduleRevisionUncheckedCreateNestedManyWithoutCreatedByInput {

    @Field(() => [CspScheduleRevisionCreateWithoutCreatedByInput], {nullable:true})
    @Type(() => CspScheduleRevisionCreateWithoutCreatedByInput)
    create?: Array<CspScheduleRevisionCreateWithoutCreatedByInput>;

    @Field(() => [CspScheduleRevisionCreateOrConnectWithoutCreatedByInput], {nullable:true})
    @Type(() => CspScheduleRevisionCreateOrConnectWithoutCreatedByInput)
    connectOrCreate?: Array<CspScheduleRevisionCreateOrConnectWithoutCreatedByInput>;

    @Field(() => CspScheduleRevisionCreateManyCreatedByInputEnvelope, {nullable:true})
    @Type(() => CspScheduleRevisionCreateManyCreatedByInputEnvelope)
    createMany?: CspScheduleRevisionCreateManyCreatedByInputEnvelope;

    @Field(() => [CspScheduleRevisionWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>>;
}
