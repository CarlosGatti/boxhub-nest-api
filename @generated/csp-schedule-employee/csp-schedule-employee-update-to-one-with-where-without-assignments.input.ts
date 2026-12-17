import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleEmployeeWhereInput } from './csp-schedule-employee-where.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeUpdateWithoutAssignmentsInput } from './csp-schedule-employee-update-without-assignments.input';

@InputType()
export class CspScheduleEmployeeUpdateToOneWithWhereWithoutAssignmentsInput {

    @Field(() => CspScheduleEmployeeWhereInput, {nullable:true})
    @Type(() => CspScheduleEmployeeWhereInput)
    where?: CspScheduleEmployeeWhereInput;

    @Field(() => CspScheduleEmployeeUpdateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspScheduleEmployeeUpdateWithoutAssignmentsInput)
    data!: CspScheduleEmployeeUpdateWithoutAssignmentsInput;
}
