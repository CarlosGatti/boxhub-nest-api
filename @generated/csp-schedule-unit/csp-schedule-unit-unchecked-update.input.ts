import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { CspScheduleUnitMemberUncheckedUpdateManyWithoutUnitNestedInput } from '../csp-schedule-unit-member/csp-schedule-unit-member-unchecked-update-many-without-unit-nested.input';
import { CspScheduleEmployeeUncheckedUpdateManyWithoutUnitNestedInput } from '../csp-schedule-employee/csp-schedule-employee-unchecked-update-many-without-unit-nested.input';
import { CspScheduleTeamUncheckedUpdateManyWithoutUnitNestedInput } from '../csp-schedule-team/csp-schedule-team-unchecked-update-many-without-unit-nested.input';
import { CspSchedulePostUncheckedUpdateManyWithoutUnitNestedInput } from '../csp-schedule-post/csp-schedule-post-unchecked-update-many-without-unit-nested.input';
import { CspScheduleShiftTemplateUncheckedUpdateManyWithoutUnitNestedInput } from '../csp-schedule-shift-template/csp-schedule-shift-template-unchecked-update-many-without-unit-nested.input';
import { CspScheduleCodeUncheckedUpdateManyWithoutUnitNestedInput } from '../csp-schedule-code/csp-schedule-code-unchecked-update-many-without-unit-nested.input';
import { CspScheduleRotationUncheckedUpdateManyWithoutUnitNestedInput } from '../csp-schedule-rotation/csp-schedule-rotation-unchecked-update-many-without-unit-nested.input';
import { CspCoverageRuleUncheckedUpdateManyWithoutUnitNestedInput } from '../csp-coverage-rule/csp-coverage-rule-unchecked-update-many-without-unit-nested.input';
import { CspScheduleMonthUncheckedUpdateManyWithoutUnitNestedInput } from '../csp-schedule-month/csp-schedule-month-unchecked-update-many-without-unit-nested.input';
import { CspScheduleImportBatchUncheckedUpdateManyWithoutUnitNestedInput } from '../csp-schedule-import-batch/csp-schedule-import-batch-unchecked-update-many-without-unit-nested.input';
import { CspOperationsFacilityUncheckedUpdateOneWithoutScheduleUnitNestedInput } from '../csp-operations-facility/csp-operations-facility-unchecked-update-one-without-schedule-unit-nested.input';

@InputType()
export class CspScheduleUnitUncheckedUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    code?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    name?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    timezone?: StringFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    allowAdjacentShifts?: BoolFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => CspScheduleUnitMemberUncheckedUpdateManyWithoutUnitNestedInput, {nullable:true})
    members?: CspScheduleUnitMemberUncheckedUpdateManyWithoutUnitNestedInput;

    @Field(() => CspScheduleEmployeeUncheckedUpdateManyWithoutUnitNestedInput, {nullable:true})
    employees?: CspScheduleEmployeeUncheckedUpdateManyWithoutUnitNestedInput;

    @Field(() => CspScheduleTeamUncheckedUpdateManyWithoutUnitNestedInput, {nullable:true})
    teams?: CspScheduleTeamUncheckedUpdateManyWithoutUnitNestedInput;

    @Field(() => CspSchedulePostUncheckedUpdateManyWithoutUnitNestedInput, {nullable:true})
    posts?: CspSchedulePostUncheckedUpdateManyWithoutUnitNestedInput;

    @Field(() => CspScheduleShiftTemplateUncheckedUpdateManyWithoutUnitNestedInput, {nullable:true})
    shiftTemplates?: CspScheduleShiftTemplateUncheckedUpdateManyWithoutUnitNestedInput;

    @Field(() => CspScheduleCodeUncheckedUpdateManyWithoutUnitNestedInput, {nullable:true})
    scheduleCodes?: CspScheduleCodeUncheckedUpdateManyWithoutUnitNestedInput;

    @Field(() => CspScheduleRotationUncheckedUpdateManyWithoutUnitNestedInput, {nullable:true})
    rotations?: CspScheduleRotationUncheckedUpdateManyWithoutUnitNestedInput;

    @Field(() => CspCoverageRuleUncheckedUpdateManyWithoutUnitNestedInput, {nullable:true})
    coverageRules?: CspCoverageRuleUncheckedUpdateManyWithoutUnitNestedInput;

    @Field(() => CspScheduleMonthUncheckedUpdateManyWithoutUnitNestedInput, {nullable:true})
    months?: CspScheduleMonthUncheckedUpdateManyWithoutUnitNestedInput;

    @Field(() => CspScheduleImportBatchUncheckedUpdateManyWithoutUnitNestedInput, {nullable:true})
    importBatches?: CspScheduleImportBatchUncheckedUpdateManyWithoutUnitNestedInput;

    @Field(() => CspOperationsFacilityUncheckedUpdateOneWithoutScheduleUnitNestedInput, {nullable:true})
    operationsFacility?: CspOperationsFacilityUncheckedUpdateOneWithoutScheduleUnitNestedInput;
}
