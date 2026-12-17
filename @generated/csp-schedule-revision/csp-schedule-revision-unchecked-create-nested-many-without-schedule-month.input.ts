import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateWithoutScheduleMonthInput } from './csp-schedule-revision-create-without-schedule-month.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateOrConnectWithoutScheduleMonthInput } from './csp-schedule-revision-create-or-connect-without-schedule-month.input';
import { CspScheduleRevisionCreateManyScheduleMonthInputEnvelope } from './csp-schedule-revision-create-many-schedule-month-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';

@InputType()
export class CspScheduleRevisionUncheckedCreateNestedManyWithoutScheduleMonthInput {

    @Field(() => [CspScheduleRevisionCreateWithoutScheduleMonthInput], {nullable:true})
    @Type(() => CspScheduleRevisionCreateWithoutScheduleMonthInput)
    create?: Array<CspScheduleRevisionCreateWithoutScheduleMonthInput>;

    @Field(() => [CspScheduleRevisionCreateOrConnectWithoutScheduleMonthInput], {nullable:true})
    @Type(() => CspScheduleRevisionCreateOrConnectWithoutScheduleMonthInput)
    connectOrCreate?: Array<CspScheduleRevisionCreateOrConnectWithoutScheduleMonthInput>;

    @Field(() => CspScheduleRevisionCreateManyScheduleMonthInputEnvelope, {nullable:true})
    @Type(() => CspScheduleRevisionCreateManyScheduleMonthInputEnvelope)
    createMany?: CspScheduleRevisionCreateManyScheduleMonthInputEnvelope;

    @Field(() => [CspScheduleRevisionWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>>;
}
