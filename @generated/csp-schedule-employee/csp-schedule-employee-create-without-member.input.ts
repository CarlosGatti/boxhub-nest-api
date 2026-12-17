import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitCreateNestedOneWithoutEmployeesInput } from '../csp-schedule-unit/csp-schedule-unit-create-nested-one-without-employees.input';
import { CspScheduleTeamCreateNestedOneWithoutEmployeesInput } from '../csp-schedule-team/csp-schedule-team-create-nested-one-without-employees.input';
import { CspScheduleAssignmentCreateNestedManyWithoutEmployeeInput } from '../csp-schedule-assignment/csp-schedule-assignment-create-nested-many-without-employee.input';
import { CspScheduleReplacementCreateNestedManyWithoutCoverEmployeeInput } from '../csp-schedule-replacement/csp-schedule-replacement-create-nested-many-without-cover-employee.input';

@InputType()
export class CspScheduleEmployeeCreateWithoutMemberInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    employeeNumber!: string;

    @Field(() => String, {nullable:true})
    badgeId?: string;

    @Field(() => String, {nullable:true})
    positionCode?: string;

    @Field(() => String, {nullable:false})
    displayName!: string;

    @Field(() => Boolean, {nullable:true})
    active?: boolean;

    @Field(() => CspScheduleUnitCreateNestedOneWithoutEmployeesInput, {nullable:false})
    unit!: CspScheduleUnitCreateNestedOneWithoutEmployeesInput;

    @Field(() => CspScheduleTeamCreateNestedOneWithoutEmployeesInput, {nullable:true})
    team?: CspScheduleTeamCreateNestedOneWithoutEmployeesInput;

    @Field(() => CspScheduleAssignmentCreateNestedManyWithoutEmployeeInput, {nullable:true})
    assignments?: CspScheduleAssignmentCreateNestedManyWithoutEmployeeInput;

    @Field(() => CspScheduleReplacementCreateNestedManyWithoutCoverEmployeeInput, {nullable:true})
    replacementsAsCover?: CspScheduleReplacementCreateNestedManyWithoutCoverEmployeeInput;
}
