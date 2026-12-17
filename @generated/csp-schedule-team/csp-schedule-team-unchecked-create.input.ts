import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspScheduleEmployeeUncheckedCreateNestedManyWithoutTeamInput } from '../csp-schedule-employee/csp-schedule-employee-unchecked-create-nested-many-without-team.input';

@InputType()
export class CspScheduleTeamUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => Int, {nullable:true})
    sortOrder?: number;

    @Field(() => CspScheduleEmployeeUncheckedCreateNestedManyWithoutTeamInput, {nullable:true})
    employees?: CspScheduleEmployeeUncheckedCreateNestedManyWithoutTeamInput;
}
