import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspScheduleUnitCreateNestedOneWithoutTeamsInput } from '../csp-schedule-unit/csp-schedule-unit-create-nested-one-without-teams.input';
import { CspScheduleEmployeeCreateNestedManyWithoutTeamInput } from '../csp-schedule-employee/csp-schedule-employee-create-nested-many-without-team.input';

@InputType()
export class CspScheduleTeamCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => Int, {nullable:true})
    sortOrder?: number;

    @Field(() => CspScheduleUnitCreateNestedOneWithoutTeamsInput, {nullable:false})
    unit!: CspScheduleUnitCreateNestedOneWithoutTeamsInput;

    @Field(() => CspScheduleEmployeeCreateNestedManyWithoutTeamInput, {nullable:true})
    employees?: CspScheduleEmployeeCreateNestedManyWithoutTeamInput;
}
