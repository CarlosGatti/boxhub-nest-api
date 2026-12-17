import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleEmployeeWhereInput } from './csp-schedule-employee-where.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeUpdateWithoutReplacementsAsCoverInput } from './csp-schedule-employee-update-without-replacements-as-cover.input';

@InputType()
export class CspScheduleEmployeeUpdateToOneWithWhereWithoutReplacementsAsCoverInput {

    @Field(() => CspScheduleEmployeeWhereInput, {nullable:true})
    @Type(() => CspScheduleEmployeeWhereInput)
    where?: CspScheduleEmployeeWhereInput;

    @Field(() => CspScheduleEmployeeUpdateWithoutReplacementsAsCoverInput, {nullable:false})
    @Type(() => CspScheduleEmployeeUpdateWithoutReplacementsAsCoverInput)
    data!: CspScheduleEmployeeUpdateWithoutReplacementsAsCoverInput;
}
