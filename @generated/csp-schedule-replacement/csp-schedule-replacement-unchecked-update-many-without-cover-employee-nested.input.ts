import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleReplacementCreateWithoutCoverEmployeeInput } from './csp-schedule-replacement-create-without-cover-employee.input';
import { Type } from 'class-transformer';
import { CspScheduleReplacementCreateOrConnectWithoutCoverEmployeeInput } from './csp-schedule-replacement-create-or-connect-without-cover-employee.input';
import { CspScheduleReplacementUpsertWithWhereUniqueWithoutCoverEmployeeInput } from './csp-schedule-replacement-upsert-with-where-unique-without-cover-employee.input';
import { CspScheduleReplacementCreateManyCoverEmployeeInputEnvelope } from './csp-schedule-replacement-create-many-cover-employee-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleReplacementWhereUniqueInput } from './csp-schedule-replacement-where-unique.input';
import { CspScheduleReplacementUpdateWithWhereUniqueWithoutCoverEmployeeInput } from './csp-schedule-replacement-update-with-where-unique-without-cover-employee.input';
import { CspScheduleReplacementUpdateManyWithWhereWithoutCoverEmployeeInput } from './csp-schedule-replacement-update-many-with-where-without-cover-employee.input';
import { CspScheduleReplacementScalarWhereInput } from './csp-schedule-replacement-scalar-where.input';

@InputType()
export class CspScheduleReplacementUncheckedUpdateManyWithoutCoverEmployeeNestedInput {

    @Field(() => [CspScheduleReplacementCreateWithoutCoverEmployeeInput], {nullable:true})
    @Type(() => CspScheduleReplacementCreateWithoutCoverEmployeeInput)
    create?: Array<CspScheduleReplacementCreateWithoutCoverEmployeeInput>;

    @Field(() => [CspScheduleReplacementCreateOrConnectWithoutCoverEmployeeInput], {nullable:true})
    @Type(() => CspScheduleReplacementCreateOrConnectWithoutCoverEmployeeInput)
    connectOrCreate?: Array<CspScheduleReplacementCreateOrConnectWithoutCoverEmployeeInput>;

    @Field(() => [CspScheduleReplacementUpsertWithWhereUniqueWithoutCoverEmployeeInput], {nullable:true})
    @Type(() => CspScheduleReplacementUpsertWithWhereUniqueWithoutCoverEmployeeInput)
    upsert?: Array<CspScheduleReplacementUpsertWithWhereUniqueWithoutCoverEmployeeInput>;

    @Field(() => CspScheduleReplacementCreateManyCoverEmployeeInputEnvelope, {nullable:true})
    @Type(() => CspScheduleReplacementCreateManyCoverEmployeeInputEnvelope)
    createMany?: CspScheduleReplacementCreateManyCoverEmployeeInputEnvelope;

    @Field(() => [CspScheduleReplacementWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleReplacementWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleReplacementWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleReplacementWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleReplacementUpdateWithWhereUniqueWithoutCoverEmployeeInput], {nullable:true})
    @Type(() => CspScheduleReplacementUpdateWithWhereUniqueWithoutCoverEmployeeInput)
    update?: Array<CspScheduleReplacementUpdateWithWhereUniqueWithoutCoverEmployeeInput>;

    @Field(() => [CspScheduleReplacementUpdateManyWithWhereWithoutCoverEmployeeInput], {nullable:true})
    @Type(() => CspScheduleReplacementUpdateManyWithWhereWithoutCoverEmployeeInput)
    updateMany?: Array<CspScheduleReplacementUpdateManyWithWhereWithoutCoverEmployeeInput>;

    @Field(() => [CspScheduleReplacementScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleReplacementScalarWhereInput)
    deleteMany?: Array<CspScheduleReplacementScalarWhereInput>;
}
