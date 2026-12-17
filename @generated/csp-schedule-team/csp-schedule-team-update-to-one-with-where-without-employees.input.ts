import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleTeamWhereInput } from './csp-schedule-team-where.input';
import { Type } from 'class-transformer';
import { CspScheduleTeamUpdateWithoutEmployeesInput } from './csp-schedule-team-update-without-employees.input';

@InputType()
export class CspScheduleTeamUpdateToOneWithWhereWithoutEmployeesInput {

    @Field(() => CspScheduleTeamWhereInput, {nullable:true})
    @Type(() => CspScheduleTeamWhereInput)
    where?: CspScheduleTeamWhereInput;

    @Field(() => CspScheduleTeamUpdateWithoutEmployeesInput, {nullable:false})
    @Type(() => CspScheduleTeamUpdateWithoutEmployeesInput)
    data!: CspScheduleTeamUpdateWithoutEmployeesInput;
}
