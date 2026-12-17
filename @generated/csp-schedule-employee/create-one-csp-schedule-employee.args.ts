import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleEmployeeCreateInput } from './csp-schedule-employee-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspScheduleEmployeeArgs {

    @Field(() => CspScheduleEmployeeCreateInput, {nullable:false})
    @Type(() => CspScheduleEmployeeCreateInput)
    data!: CspScheduleEmployeeCreateInput;
}
