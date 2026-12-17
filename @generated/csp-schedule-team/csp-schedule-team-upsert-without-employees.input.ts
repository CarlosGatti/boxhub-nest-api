import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleTeamUpdateWithoutEmployeesInput } from './csp-schedule-team-update-without-employees.input';
import { Type } from 'class-transformer';
import { CspScheduleTeamCreateWithoutEmployeesInput } from './csp-schedule-team-create-without-employees.input';
import { CspScheduleTeamWhereInput } from './csp-schedule-team-where.input';

@InputType()
export class CspScheduleTeamUpsertWithoutEmployeesInput {

    @Field(() => CspScheduleTeamUpdateWithoutEmployeesInput, {nullable:false})
    @Type(() => CspScheduleTeamUpdateWithoutEmployeesInput)
    update!: CspScheduleTeamUpdateWithoutEmployeesInput;

    @Field(() => CspScheduleTeamCreateWithoutEmployeesInput, {nullable:false})
    @Type(() => CspScheduleTeamCreateWithoutEmployeesInput)
    create!: CspScheduleTeamCreateWithoutEmployeesInput;

    @Field(() => CspScheduleTeamWhereInput, {nullable:true})
    @Type(() => CspScheduleTeamWhereInput)
    where?: CspScheduleTeamWhereInput;
}
