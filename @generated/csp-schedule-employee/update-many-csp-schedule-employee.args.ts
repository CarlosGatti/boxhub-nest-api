import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleEmployeeUpdateManyMutationInput } from './csp-schedule-employee-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeWhereInput } from './csp-schedule-employee-where.input';

@ArgsType()
export class UpdateManyCspScheduleEmployeeArgs {

    @Field(() => CspScheduleEmployeeUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleEmployeeUpdateManyMutationInput)
    data!: CspScheduleEmployeeUpdateManyMutationInput;

    @Field(() => CspScheduleEmployeeWhereInput, {nullable:true})
    @Type(() => CspScheduleEmployeeWhereInput)
    where?: CspScheduleEmployeeWhereInput;
}
