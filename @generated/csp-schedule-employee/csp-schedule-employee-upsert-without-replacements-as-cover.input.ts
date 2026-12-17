import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleEmployeeUpdateWithoutReplacementsAsCoverInput } from './csp-schedule-employee-update-without-replacements-as-cover.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeCreateWithoutReplacementsAsCoverInput } from './csp-schedule-employee-create-without-replacements-as-cover.input';
import { CspScheduleEmployeeWhereInput } from './csp-schedule-employee-where.input';

@InputType()
export class CspScheduleEmployeeUpsertWithoutReplacementsAsCoverInput {

    @Field(() => CspScheduleEmployeeUpdateWithoutReplacementsAsCoverInput, {nullable:false})
    @Type(() => CspScheduleEmployeeUpdateWithoutReplacementsAsCoverInput)
    update!: CspScheduleEmployeeUpdateWithoutReplacementsAsCoverInput;

    @Field(() => CspScheduleEmployeeCreateWithoutReplacementsAsCoverInput, {nullable:false})
    @Type(() => CspScheduleEmployeeCreateWithoutReplacementsAsCoverInput)
    create!: CspScheduleEmployeeCreateWithoutReplacementsAsCoverInput;

    @Field(() => CspScheduleEmployeeWhereInput, {nullable:true})
    @Type(() => CspScheduleEmployeeWhereInput)
    where?: CspScheduleEmployeeWhereInput;
}
