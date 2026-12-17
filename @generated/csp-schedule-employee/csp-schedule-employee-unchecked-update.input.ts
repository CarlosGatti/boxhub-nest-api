import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { CspScheduleUnitMemberUncheckedUpdateOneWithoutEmployeeNestedInput } from '../csp-schedule-unit-member/csp-schedule-unit-member-unchecked-update-one-without-employee-nested.input';
import { CspScheduleAssignmentUncheckedUpdateManyWithoutEmployeeNestedInput } from '../csp-schedule-assignment/csp-schedule-assignment-unchecked-update-many-without-employee-nested.input';
import { CspScheduleReplacementUncheckedUpdateManyWithoutCoverEmployeeNestedInput } from '../csp-schedule-replacement/csp-schedule-replacement-unchecked-update-many-without-cover-employee-nested.input';

@InputType()
export class CspScheduleEmployeeUncheckedUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    unitId?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    employeeNumber?: StringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    badgeId?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    positionCode?: NullableStringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    displayName?: StringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    teamId?: NullableStringFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    active?: BoolFieldUpdateOperationsInput;

    @Field(() => CspScheduleUnitMemberUncheckedUpdateOneWithoutEmployeeNestedInput, {nullable:true})
    member?: CspScheduleUnitMemberUncheckedUpdateOneWithoutEmployeeNestedInput;

    @Field(() => CspScheduleAssignmentUncheckedUpdateManyWithoutEmployeeNestedInput, {nullable:true})
    assignments?: CspScheduleAssignmentUncheckedUpdateManyWithoutEmployeeNestedInput;

    @Field(() => CspScheduleReplacementUncheckedUpdateManyWithoutCoverEmployeeNestedInput, {nullable:true})
    replacementsAsCover?: CspScheduleReplacementUncheckedUpdateManyWithoutCoverEmployeeNestedInput;
}
