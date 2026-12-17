import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { CspScheduleUnitUpdateOneRequiredWithoutEmployeesNestedInput } from '../csp-schedule-unit/csp-schedule-unit-update-one-required-without-employees-nested.input';
import { CspScheduleTeamUpdateOneWithoutEmployeesNestedInput } from '../csp-schedule-team/csp-schedule-team-update-one-without-employees-nested.input';
import { CspScheduleUnitMemberUpdateOneWithoutEmployeeNestedInput } from '../csp-schedule-unit-member/csp-schedule-unit-member-update-one-without-employee-nested.input';
import { CspScheduleAssignmentUpdateManyWithoutEmployeeNestedInput } from '../csp-schedule-assignment/csp-schedule-assignment-update-many-without-employee-nested.input';
import { CspScheduleReplacementUpdateManyWithoutCoverEmployeeNestedInput } from '../csp-schedule-replacement/csp-schedule-replacement-update-many-without-cover-employee-nested.input';

@InputType()
export class CspScheduleEmployeeUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    employeeNumber?: StringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    badgeId?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    positionCode?: NullableStringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    displayName?: StringFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    active?: BoolFieldUpdateOperationsInput;

    @Field(() => CspScheduleUnitUpdateOneRequiredWithoutEmployeesNestedInput, {nullable:true})
    unit?: CspScheduleUnitUpdateOneRequiredWithoutEmployeesNestedInput;

    @Field(() => CspScheduleTeamUpdateOneWithoutEmployeesNestedInput, {nullable:true})
    team?: CspScheduleTeamUpdateOneWithoutEmployeesNestedInput;

    @Field(() => CspScheduleUnitMemberUpdateOneWithoutEmployeeNestedInput, {nullable:true})
    member?: CspScheduleUnitMemberUpdateOneWithoutEmployeeNestedInput;

    @Field(() => CspScheduleAssignmentUpdateManyWithoutEmployeeNestedInput, {nullable:true})
    assignments?: CspScheduleAssignmentUpdateManyWithoutEmployeeNestedInput;

    @Field(() => CspScheduleReplacementUpdateManyWithoutCoverEmployeeNestedInput, {nullable:true})
    replacementsAsCover?: CspScheduleReplacementUpdateManyWithoutCoverEmployeeNestedInput;
}
