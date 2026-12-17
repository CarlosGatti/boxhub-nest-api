import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentUncheckedCreateNestedManyWithoutEmployeeInput } from '../csp-schedule-assignment/csp-schedule-assignment-unchecked-create-nested-many-without-employee.input';
import { CspScheduleReplacementUncheckedCreateNestedManyWithoutCoverEmployeeInput } from '../csp-schedule-replacement/csp-schedule-replacement-unchecked-create-nested-many-without-cover-employee.input';

@InputType()
export class CspScheduleEmployeeUncheckedCreateWithoutMemberInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:false})
    employeeNumber!: string;

    @Field(() => String, {nullable:true})
    badgeId?: string;

    @Field(() => String, {nullable:true})
    positionCode?: string;

    @Field(() => String, {nullable:false})
    displayName!: string;

    @Field(() => String, {nullable:true})
    teamId?: string;

    @Field(() => Boolean, {nullable:true})
    active?: boolean;

    @Field(() => CspScheduleAssignmentUncheckedCreateNestedManyWithoutEmployeeInput, {nullable:true})
    assignments?: CspScheduleAssignmentUncheckedCreateNestedManyWithoutEmployeeInput;

    @Field(() => CspScheduleReplacementUncheckedCreateNestedManyWithoutCoverEmployeeInput, {nullable:true})
    replacementsAsCover?: CspScheduleReplacementUncheckedCreateNestedManyWithoutCoverEmployeeInput;
}
