import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleEmployeeWhereUniqueInput } from './csp-schedule-employee-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeCreateWithoutAssignmentsInput } from './csp-schedule-employee-create-without-assignments.input';

@InputType()
export class CspScheduleEmployeeCreateOrConnectWithoutAssignmentsInput {

    @Field(() => CspScheduleEmployeeWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleEmployeeWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleEmployeeWhereUniqueInput, 'id' | 'unitId_employeeNumber'>;

    @Field(() => CspScheduleEmployeeCreateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspScheduleEmployeeCreateWithoutAssignmentsInput)
    create!: CspScheduleEmployeeCreateWithoutAssignmentsInput;
}
