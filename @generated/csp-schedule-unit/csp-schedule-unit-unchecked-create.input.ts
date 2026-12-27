import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitMemberUncheckedCreateNestedManyWithoutUnitInput } from '../csp-schedule-unit-member/csp-schedule-unit-member-unchecked-create-nested-many-without-unit.input';
import { CspScheduleEmployeeUncheckedCreateNestedManyWithoutUnitInput } from '../csp-schedule-employee/csp-schedule-employee-unchecked-create-nested-many-without-unit.input';
import { CspScheduleTeamUncheckedCreateNestedManyWithoutUnitInput } from '../csp-schedule-team/csp-schedule-team-unchecked-create-nested-many-without-unit.input';
import { CspSchedulePostUncheckedCreateNestedManyWithoutUnitInput } from '../csp-schedule-post/csp-schedule-post-unchecked-create-nested-many-without-unit.input';
import { CspScheduleShiftTemplateUncheckedCreateNestedManyWithoutUnitInput } from '../csp-schedule-shift-template/csp-schedule-shift-template-unchecked-create-nested-many-without-unit.input';
import { CspScheduleCodeUncheckedCreateNestedManyWithoutUnitInput } from '../csp-schedule-code/csp-schedule-code-unchecked-create-nested-many-without-unit.input';
import { CspScheduleRotationUncheckedCreateNestedManyWithoutUnitInput } from '../csp-schedule-rotation/csp-schedule-rotation-unchecked-create-nested-many-without-unit.input';
import { CspCoverageRuleUncheckedCreateNestedManyWithoutUnitInput } from '../csp-coverage-rule/csp-coverage-rule-unchecked-create-nested-many-without-unit.input';
import { CspScheduleMonthUncheckedCreateNestedManyWithoutUnitInput } from '../csp-schedule-month/csp-schedule-month-unchecked-create-nested-many-without-unit.input';
import { CspScheduleImportBatchUncheckedCreateNestedManyWithoutUnitInput } from '../csp-schedule-import-batch/csp-schedule-import-batch-unchecked-create-nested-many-without-unit.input';
import { CspOperationsFacilityUncheckedCreateNestedOneWithoutScheduleUnitInput } from '../csp-operations-facility/csp-operations-facility-unchecked-create-nested-one-without-schedule-unit.input';

@InputType()
export class CspScheduleUnitUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    name!: string;

    @Field(() => String, {nullable:true})
    timezone?: string;

    @Field(() => Boolean, {nullable:true})
    allowAdjacentShifts?: boolean;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => CspScheduleUnitMemberUncheckedCreateNestedManyWithoutUnitInput, {nullable:true})
    members?: CspScheduleUnitMemberUncheckedCreateNestedManyWithoutUnitInput;

    @Field(() => CspScheduleEmployeeUncheckedCreateNestedManyWithoutUnitInput, {nullable:true})
    employees?: CspScheduleEmployeeUncheckedCreateNestedManyWithoutUnitInput;

    @Field(() => CspScheduleTeamUncheckedCreateNestedManyWithoutUnitInput, {nullable:true})
    teams?: CspScheduleTeamUncheckedCreateNestedManyWithoutUnitInput;

    @Field(() => CspSchedulePostUncheckedCreateNestedManyWithoutUnitInput, {nullable:true})
    posts?: CspSchedulePostUncheckedCreateNestedManyWithoutUnitInput;

    @Field(() => CspScheduleShiftTemplateUncheckedCreateNestedManyWithoutUnitInput, {nullable:true})
    shiftTemplates?: CspScheduleShiftTemplateUncheckedCreateNestedManyWithoutUnitInput;

    @Field(() => CspScheduleCodeUncheckedCreateNestedManyWithoutUnitInput, {nullable:true})
    scheduleCodes?: CspScheduleCodeUncheckedCreateNestedManyWithoutUnitInput;

    @Field(() => CspScheduleRotationUncheckedCreateNestedManyWithoutUnitInput, {nullable:true})
    rotations?: CspScheduleRotationUncheckedCreateNestedManyWithoutUnitInput;

    @Field(() => CspCoverageRuleUncheckedCreateNestedManyWithoutUnitInput, {nullable:true})
    coverageRules?: CspCoverageRuleUncheckedCreateNestedManyWithoutUnitInput;

    @Field(() => CspScheduleMonthUncheckedCreateNestedManyWithoutUnitInput, {nullable:true})
    months?: CspScheduleMonthUncheckedCreateNestedManyWithoutUnitInput;

    @Field(() => CspScheduleImportBatchUncheckedCreateNestedManyWithoutUnitInput, {nullable:true})
    importBatches?: CspScheduleImportBatchUncheckedCreateNestedManyWithoutUnitInput;

    @Field(() => CspOperationsFacilityUncheckedCreateNestedOneWithoutScheduleUnitInput, {nullable:true})
    operationsFacility?: CspOperationsFacilityUncheckedCreateNestedOneWithoutScheduleUnitInput;
}
