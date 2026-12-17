import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleReplacementCreateWithoutCoverEmployeeInput } from './csp-schedule-replacement-create-without-cover-employee.input';
import { Type } from 'class-transformer';
import { CspScheduleReplacementCreateOrConnectWithoutCoverEmployeeInput } from './csp-schedule-replacement-create-or-connect-without-cover-employee.input';
import { CspScheduleReplacementCreateManyCoverEmployeeInputEnvelope } from './csp-schedule-replacement-create-many-cover-employee-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleReplacementWhereUniqueInput } from './csp-schedule-replacement-where-unique.input';

@InputType()
export class CspScheduleReplacementUncheckedCreateNestedManyWithoutCoverEmployeeInput {

    @Field(() => [CspScheduleReplacementCreateWithoutCoverEmployeeInput], {nullable:true})
    @Type(() => CspScheduleReplacementCreateWithoutCoverEmployeeInput)
    create?: Array<CspScheduleReplacementCreateWithoutCoverEmployeeInput>;

    @Field(() => [CspScheduleReplacementCreateOrConnectWithoutCoverEmployeeInput], {nullable:true})
    @Type(() => CspScheduleReplacementCreateOrConnectWithoutCoverEmployeeInput)
    connectOrCreate?: Array<CspScheduleReplacementCreateOrConnectWithoutCoverEmployeeInput>;

    @Field(() => CspScheduleReplacementCreateManyCoverEmployeeInputEnvelope, {nullable:true})
    @Type(() => CspScheduleReplacementCreateManyCoverEmployeeInputEnvelope)
    createMany?: CspScheduleReplacementCreateManyCoverEmployeeInputEnvelope;

    @Field(() => [CspScheduleReplacementWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>>;
}
