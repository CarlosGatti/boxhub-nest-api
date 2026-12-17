import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleReplacementWhereUniqueInput } from './csp-schedule-replacement-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleReplacementUpdateWithoutCoverEmployeeInput } from './csp-schedule-replacement-update-without-cover-employee.input';

@InputType()
export class CspScheduleReplacementUpdateWithWhereUniqueWithoutCoverEmployeeInput {

    @Field(() => CspScheduleReplacementWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleReplacementUpdateWithoutCoverEmployeeInput, {nullable:false})
    @Type(() => CspScheduleReplacementUpdateWithoutCoverEmployeeInput)
    data!: CspScheduleReplacementUpdateWithoutCoverEmployeeInput;
}
