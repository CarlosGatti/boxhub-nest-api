import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateWithoutCreatedByInput } from './csp-schedule-revision-create-without-created-by.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateOrConnectWithoutCreatedByInput } from './csp-schedule-revision-create-or-connect-without-created-by.input';
import { CspScheduleRevisionUpsertWithWhereUniqueWithoutCreatedByInput } from './csp-schedule-revision-upsert-with-where-unique-without-created-by.input';
import { CspScheduleRevisionCreateManyCreatedByInputEnvelope } from './csp-schedule-revision-create-many-created-by-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';
import { CspScheduleRevisionUpdateWithWhereUniqueWithoutCreatedByInput } from './csp-schedule-revision-update-with-where-unique-without-created-by.input';
import { CspScheduleRevisionUpdateManyWithWhereWithoutCreatedByInput } from './csp-schedule-revision-update-many-with-where-without-created-by.input';
import { CspScheduleRevisionScalarWhereInput } from './csp-schedule-revision-scalar-where.input';

@InputType()
export class CspScheduleRevisionUncheckedUpdateManyWithoutCreatedByNestedInput {

    @Field(() => [CspScheduleRevisionCreateWithoutCreatedByInput], {nullable:true})
    @Type(() => CspScheduleRevisionCreateWithoutCreatedByInput)
    create?: Array<CspScheduleRevisionCreateWithoutCreatedByInput>;

    @Field(() => [CspScheduleRevisionCreateOrConnectWithoutCreatedByInput], {nullable:true})
    @Type(() => CspScheduleRevisionCreateOrConnectWithoutCreatedByInput)
    connectOrCreate?: Array<CspScheduleRevisionCreateOrConnectWithoutCreatedByInput>;

    @Field(() => [CspScheduleRevisionUpsertWithWhereUniqueWithoutCreatedByInput], {nullable:true})
    @Type(() => CspScheduleRevisionUpsertWithWhereUniqueWithoutCreatedByInput)
    upsert?: Array<CspScheduleRevisionUpsertWithWhereUniqueWithoutCreatedByInput>;

    @Field(() => CspScheduleRevisionCreateManyCreatedByInputEnvelope, {nullable:true})
    @Type(() => CspScheduleRevisionCreateManyCreatedByInputEnvelope)
    createMany?: CspScheduleRevisionCreateManyCreatedByInputEnvelope;

    @Field(() => [CspScheduleRevisionWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>>;

    @Field(() => [CspScheduleRevisionWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>>;

    @Field(() => [CspScheduleRevisionWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>>;

    @Field(() => [CspScheduleRevisionWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>>;

    @Field(() => [CspScheduleRevisionUpdateWithWhereUniqueWithoutCreatedByInput], {nullable:true})
    @Type(() => CspScheduleRevisionUpdateWithWhereUniqueWithoutCreatedByInput)
    update?: Array<CspScheduleRevisionUpdateWithWhereUniqueWithoutCreatedByInput>;

    @Field(() => [CspScheduleRevisionUpdateManyWithWhereWithoutCreatedByInput], {nullable:true})
    @Type(() => CspScheduleRevisionUpdateManyWithWhereWithoutCreatedByInput)
    updateMany?: Array<CspScheduleRevisionUpdateManyWithWhereWithoutCreatedByInput>;

    @Field(() => [CspScheduleRevisionScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleRevisionScalarWhereInput)
    deleteMany?: Array<CspScheduleRevisionScalarWhereInput>;
}
