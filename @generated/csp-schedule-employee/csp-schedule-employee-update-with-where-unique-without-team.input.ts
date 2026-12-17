import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleEmployeeWhereUniqueInput } from './csp-schedule-employee-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeUpdateWithoutTeamInput } from './csp-schedule-employee-update-without-team.input';

@InputType()
export class CspScheduleEmployeeUpdateWithWhereUniqueWithoutTeamInput {

    @Field(() => CspScheduleEmployeeWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleEmployeeWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleEmployeeWhereUniqueInput, 'id' | 'unitId_employeeNumber'>;

    @Field(() => CspScheduleEmployeeUpdateWithoutTeamInput, {nullable:false})
    @Type(() => CspScheduleEmployeeUpdateWithoutTeamInput)
    data!: CspScheduleEmployeeUpdateWithoutTeamInput;
}
