import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { CspScheduleUnitMemberUpdateManyWithoutUnitNestedInput } from '../csp-schedule-unit-member/csp-schedule-unit-member-update-many-without-unit-nested.input';
import { CspScheduleEmployeeUpdateManyWithoutUnitNestedInput } from '../csp-schedule-employee/csp-schedule-employee-update-many-without-unit-nested.input';
import { CspScheduleTeamUpdateManyWithoutUnitNestedInput } from '../csp-schedule-team/csp-schedule-team-update-many-without-unit-nested.input';
import { CspSchedulePostUpdateManyWithoutUnitNestedInput } from '../csp-schedule-post/csp-schedule-post-update-many-without-unit-nested.input';
import { CspScheduleShiftTemplateUpdateManyWithoutUnitNestedInput } from '../csp-schedule-shift-template/csp-schedule-shift-template-update-many-without-unit-nested.input';
import { CspScheduleCodeUpdateManyWithoutUnitNestedInput } from '../csp-schedule-code/csp-schedule-code-update-many-without-unit-nested.input';
import { CspScheduleRotationUpdateManyWithoutUnitNestedInput } from '../csp-schedule-rotation/csp-schedule-rotation-update-many-without-unit-nested.input';
import { CspCoverageRuleUpdateManyWithoutUnitNestedInput } from '../csp-coverage-rule/csp-coverage-rule-update-many-without-unit-nested.input';
import { CspScheduleMonthUpdateManyWithoutUnitNestedInput } from '../csp-schedule-month/csp-schedule-month-update-many-without-unit-nested.input';
import { CspScheduleImportBatchUpdateManyWithoutUnitNestedInput } from '../csp-schedule-import-batch/csp-schedule-import-batch-update-many-without-unit-nested.input';
import { CspOperationsFacilityUpdateOneWithoutScheduleUnitNestedInput } from '../csp-operations-facility/csp-operations-facility-update-one-without-schedule-unit-nested.input';

@InputType()
export class CspScheduleUnitUpdateInput {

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

    @Field(() => CspScheduleUnitMemberUpdateManyWithoutUnitNestedInput, {nullable:true})
    members?: CspScheduleUnitMemberUpdateManyWithoutUnitNestedInput;

    @Field(() => CspScheduleEmployeeUpdateManyWithoutUnitNestedInput, {nullable:true})
    employees?: CspScheduleEmployeeUpdateManyWithoutUnitNestedInput;

    @Field(() => CspScheduleTeamUpdateManyWithoutUnitNestedInput, {nullable:true})
    teams?: CspScheduleTeamUpdateManyWithoutUnitNestedInput;

    @Field(() => CspSchedulePostUpdateManyWithoutUnitNestedInput, {nullable:true})
    posts?: CspSchedulePostUpdateManyWithoutUnitNestedInput;

    @Field(() => CspScheduleShiftTemplateUpdateManyWithoutUnitNestedInput, {nullable:true})
    shiftTemplates?: CspScheduleShiftTemplateUpdateManyWithoutUnitNestedInput;

    @Field(() => CspScheduleCodeUpdateManyWithoutUnitNestedInput, {nullable:true})
    scheduleCodes?: CspScheduleCodeUpdateManyWithoutUnitNestedInput;

    @Field(() => CspScheduleRotationUpdateManyWithoutUnitNestedInput, {nullable:true})
    rotations?: CspScheduleRotationUpdateManyWithoutUnitNestedInput;

    @Field(() => CspCoverageRuleUpdateManyWithoutUnitNestedInput, {nullable:true})
    coverageRules?: CspCoverageRuleUpdateManyWithoutUnitNestedInput;

    @Field(() => CspScheduleMonthUpdateManyWithoutUnitNestedInput, {nullable:true})
    months?: CspScheduleMonthUpdateManyWithoutUnitNestedInput;

    @Field(() => CspScheduleImportBatchUpdateManyWithoutUnitNestedInput, {nullable:true})
    importBatches?: CspScheduleImportBatchUpdateManyWithoutUnitNestedInput;

    @Field(() => CspOperationsFacilityUpdateOneWithoutScheduleUnitNestedInput, {nullable:true})
    operationsFacility?: CspOperationsFacilityUpdateOneWithoutScheduleUnitNestedInput;
}
