import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleEmployeeWhereInput } from './csp-schedule-employee-where.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeUpdateWithoutMemberInput } from './csp-schedule-employee-update-without-member.input';

@InputType()
export class CspScheduleEmployeeUpdateToOneWithWhereWithoutMemberInput {

    @Field(() => CspScheduleEmployeeWhereInput, {nullable:true})
    @Type(() => CspScheduleEmployeeWhereInput)
    where?: CspScheduleEmployeeWhereInput;

    @Field(() => CspScheduleEmployeeUpdateWithoutMemberInput, {nullable:false})
    @Type(() => CspScheduleEmployeeUpdateWithoutMemberInput)
    data!: CspScheduleEmployeeUpdateWithoutMemberInput;
}
