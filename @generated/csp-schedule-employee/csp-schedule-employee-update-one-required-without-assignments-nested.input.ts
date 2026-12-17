import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleEmployeeCreateWithoutAssignmentsInput } from './csp-schedule-employee-create-without-assignments.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeCreateOrConnectWithoutAssignmentsInput } from './csp-schedule-employee-create-or-connect-without-assignments.input';
import { CspScheduleEmployeeUpsertWithoutAssignmentsInput } from './csp-schedule-employee-upsert-without-assignments.input';
import { Prisma } from '@prisma/client';
import { CspScheduleEmployeeWhereUniqueInput } from './csp-schedule-employee-where-unique.input';
import { CspScheduleEmployeeUpdateToOneWithWhereWithoutAssignmentsInput } from './csp-schedule-employee-update-to-one-with-where-without-assignments.input';

@InputType()
export class CspScheduleEmployeeUpdateOneRequiredWithoutAssignmentsNestedInput {

    @Field(() => CspScheduleEmployeeCreateWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspScheduleEmployeeCreateWithoutAssignmentsInput)
    create?: CspScheduleEmployeeCreateWithoutAssignmentsInput;

    @Field(() => CspScheduleEmployeeCreateOrConnectWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspScheduleEmployeeCreateOrConnectWithoutAssignmentsInput)
    connectOrCreate?: CspScheduleEmployeeCreateOrConnectWithoutAssignmentsInput;

    @Field(() => CspScheduleEmployeeUpsertWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspScheduleEmployeeUpsertWithoutAssignmentsInput)
    upsert?: CspScheduleEmployeeUpsertWithoutAssignmentsInput;

    @Field(() => CspScheduleEmployeeWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleEmployeeWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleEmployeeWhereUniqueInput, 'id' | 'unitId_employeeNumber'>;

    @Field(() => CspScheduleEmployeeUpdateToOneWithWhereWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspScheduleEmployeeUpdateToOneWithWhereWithoutAssignmentsInput)
    update?: CspScheduleEmployeeUpdateToOneWithWhereWithoutAssignmentsInput;
}
