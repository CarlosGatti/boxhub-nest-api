import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleEmployeeScalarWhereInput } from './csp-schedule-employee-scalar-where.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeUpdateManyMutationInput } from './csp-schedule-employee-update-many-mutation.input';

@InputType()
export class CspScheduleEmployeeUpdateManyWithWhereWithoutTeamInput {

    @Field(() => CspScheduleEmployeeScalarWhereInput, {nullable:false})
    @Type(() => CspScheduleEmployeeScalarWhereInput)
    where!: CspScheduleEmployeeScalarWhereInput;

    @Field(() => CspScheduleEmployeeUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleEmployeeUpdateManyMutationInput)
    data!: CspScheduleEmployeeUpdateManyMutationInput;
}
