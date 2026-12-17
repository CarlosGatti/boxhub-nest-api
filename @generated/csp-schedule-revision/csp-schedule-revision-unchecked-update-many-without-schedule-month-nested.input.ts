import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateWithoutScheduleMonthInput } from './csp-schedule-revision-create-without-schedule-month.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateOrConnectWithoutScheduleMonthInput } from './csp-schedule-revision-create-or-connect-without-schedule-month.input';
import { CspScheduleRevisionUpsertWithWhereUniqueWithoutScheduleMonthInput } from './csp-schedule-revision-upsert-with-where-unique-without-schedule-month.input';
import { CspScheduleRevisionCreateManyScheduleMonthInputEnvelope } from './csp-schedule-revision-create-many-schedule-month-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';
import { CspScheduleRevisionUpdateWithWhereUniqueWithoutScheduleMonthInput } from './csp-schedule-revision-update-with-where-unique-without-schedule-month.input';
import { CspScheduleRevisionUpdateManyWithWhereWithoutScheduleMonthInput } from './csp-schedule-revision-update-many-with-where-without-schedule-month.input';
import { CspScheduleRevisionScalarWhereInput } from './csp-schedule-revision-scalar-where.input';

@InputType()
export class CspScheduleRevisionUncheckedUpdateManyWithoutScheduleMonthNestedInput {

    @Field(() => [CspScheduleRevisionCreateWithoutScheduleMonthInput], {nullable:true})
    @Type(() => CspScheduleRevisionCreateWithoutScheduleMonthInput)
    create?: Array<CspScheduleRevisionCreateWithoutScheduleMonthInput>;

    @Field(() => [CspScheduleRevisionCreateOrConnectWithoutScheduleMonthInput], {nullable:true})
    @Type(() => CspScheduleRevisionCreateOrConnectWithoutScheduleMonthInput)
    connectOrCreate?: Array<CspScheduleRevisionCreateOrConnectWithoutScheduleMonthInput>;

    @Field(() => [CspScheduleRevisionUpsertWithWhereUniqueWithoutScheduleMonthInput], {nullable:true})
    @Type(() => CspScheduleRevisionUpsertWithWhereUniqueWithoutScheduleMonthInput)
    upsert?: Array<CspScheduleRevisionUpsertWithWhereUniqueWithoutScheduleMonthInput>;

    @Field(() => CspScheduleRevisionCreateManyScheduleMonthInputEnvelope, {nullable:true})
    @Type(() => CspScheduleRevisionCreateManyScheduleMonthInputEnvelope)
    createMany?: CspScheduleRevisionCreateManyScheduleMonthInputEnvelope;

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

    @Field(() => [CspScheduleRevisionUpdateWithWhereUniqueWithoutScheduleMonthInput], {nullable:true})
    @Type(() => CspScheduleRevisionUpdateWithWhereUniqueWithoutScheduleMonthInput)
    update?: Array<CspScheduleRevisionUpdateWithWhereUniqueWithoutScheduleMonthInput>;

    @Field(() => [CspScheduleRevisionUpdateManyWithWhereWithoutScheduleMonthInput], {nullable:true})
    @Type(() => CspScheduleRevisionUpdateManyWithWhereWithoutScheduleMonthInput)
    updateMany?: Array<CspScheduleRevisionUpdateManyWithWhereWithoutScheduleMonthInput>;

    @Field(() => [CspScheduleRevisionScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleRevisionScalarWhereInput)
    deleteMany?: Array<CspScheduleRevisionScalarWhereInput>;
}
