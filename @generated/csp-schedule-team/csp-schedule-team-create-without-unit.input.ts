import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspScheduleEmployeeCreateNestedManyWithoutTeamInput } from '../csp-schedule-employee/csp-schedule-employee-create-nested-many-without-team.input';

@InputType()
export class CspScheduleTeamCreateWithoutUnitInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => Int, {nullable:true})
    sortOrder?: number;

    @Field(() => CspScheduleEmployeeCreateNestedManyWithoutTeamInput, {nullable:true})
    employees?: CspScheduleEmployeeCreateNestedManyWithoutTeamInput;
}
