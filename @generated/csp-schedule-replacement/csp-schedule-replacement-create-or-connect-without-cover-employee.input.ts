import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleReplacementWhereUniqueInput } from './csp-schedule-replacement-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleReplacementCreateWithoutCoverEmployeeInput } from './csp-schedule-replacement-create-without-cover-employee.input';

@InputType()
export class CspScheduleReplacementCreateOrConnectWithoutCoverEmployeeInput {

    @Field(() => CspScheduleReplacementWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleReplacementCreateWithoutCoverEmployeeInput, {nullable:false})
    @Type(() => CspScheduleReplacementCreateWithoutCoverEmployeeInput)
    create!: CspScheduleReplacementCreateWithoutCoverEmployeeInput;
}
