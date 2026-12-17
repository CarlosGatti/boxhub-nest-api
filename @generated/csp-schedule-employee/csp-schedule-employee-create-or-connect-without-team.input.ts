import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleEmployeeWhereUniqueInput } from './csp-schedule-employee-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeCreateWithoutTeamInput } from './csp-schedule-employee-create-without-team.input';

@InputType()
export class CspScheduleEmployeeCreateOrConnectWithoutTeamInput {

    @Field(() => CspScheduleEmployeeWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleEmployeeWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleEmployeeWhereUniqueInput, 'id' | 'unitId_employeeNumber'>;

    @Field(() => CspScheduleEmployeeCreateWithoutTeamInput, {nullable:false})
    @Type(() => CspScheduleEmployeeCreateWithoutTeamInput)
    create!: CspScheduleEmployeeCreateWithoutTeamInput;
}
