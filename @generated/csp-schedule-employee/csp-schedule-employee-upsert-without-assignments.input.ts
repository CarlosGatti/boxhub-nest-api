import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleEmployeeUpdateWithoutAssignmentsInput } from './csp-schedule-employee-update-without-assignments.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeCreateWithoutAssignmentsInput } from './csp-schedule-employee-create-without-assignments.input';
import { CspScheduleEmployeeWhereInput } from './csp-schedule-employee-where.input';

@InputType()
export class CspScheduleEmployeeUpsertWithoutAssignmentsInput {

    @Field(() => CspScheduleEmployeeUpdateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspScheduleEmployeeUpdateWithoutAssignmentsInput)
    update!: CspScheduleEmployeeUpdateWithoutAssignmentsInput;

    @Field(() => CspScheduleEmployeeCreateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspScheduleEmployeeCreateWithoutAssignmentsInput)
    create!: CspScheduleEmployeeCreateWithoutAssignmentsInput;

    @Field(() => CspScheduleEmployeeWhereInput, {nullable:true})
    @Type(() => CspScheduleEmployeeWhereInput)
    where?: CspScheduleEmployeeWhereInput;
}
