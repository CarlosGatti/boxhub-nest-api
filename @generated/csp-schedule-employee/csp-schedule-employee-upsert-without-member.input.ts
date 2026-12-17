import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleEmployeeUpdateWithoutMemberInput } from './csp-schedule-employee-update-without-member.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeCreateWithoutMemberInput } from './csp-schedule-employee-create-without-member.input';
import { CspScheduleEmployeeWhereInput } from './csp-schedule-employee-where.input';

@InputType()
export class CspScheduleEmployeeUpsertWithoutMemberInput {

    @Field(() => CspScheduleEmployeeUpdateWithoutMemberInput, {nullable:false})
    @Type(() => CspScheduleEmployeeUpdateWithoutMemberInput)
    update!: CspScheduleEmployeeUpdateWithoutMemberInput;

    @Field(() => CspScheduleEmployeeCreateWithoutMemberInput, {nullable:false})
    @Type(() => CspScheduleEmployeeCreateWithoutMemberInput)
    create!: CspScheduleEmployeeCreateWithoutMemberInput;

    @Field(() => CspScheduleEmployeeWhereInput, {nullable:true})
    @Type(() => CspScheduleEmployeeWhereInput)
    where?: CspScheduleEmployeeWhereInput;
}
