import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitMemberCreateNestedManyWithoutUnitInput } from '../csp-schedule-unit-member/csp-schedule-unit-member-create-nested-many-without-unit.input';
import { CspScheduleEmployeeCreateNestedManyWithoutUnitInput } from '../csp-schedule-employee/csp-schedule-employee-create-nested-many-without-unit.input';
import { CspScheduleTeamCreateNestedManyWithoutUnitInput } from '../csp-schedule-team/csp-schedule-team-create-nested-many-without-unit.input';
import { CspSchedulePostCreateNestedManyWithoutUnitInput } from '../csp-schedule-post/csp-schedule-post-create-nested-many-without-unit.input';
import { CspScheduleShiftTemplateCreateNestedManyWithoutUnitInput } from '../csp-schedule-shift-template/csp-schedule-shift-template-create-nested-many-without-unit.input';
import { CspScheduleCodeCreateNestedManyWithoutUnitInput } from '../csp-schedule-code/csp-schedule-code-create-nested-many-without-unit.input';
import { CspScheduleRotationCreateNestedManyWithoutUnitInput } from '../csp-schedule-rotation/csp-schedule-rotation-create-nested-many-without-unit.input';
import { CspCoverageRuleCreateNestedManyWithoutUnitInput } from '../csp-coverage-rule/csp-coverage-rule-create-nested-many-without-unit.input';
import { CspScheduleMonthCreateNestedManyWithoutUnitInput } from '../csp-schedule-month/csp-schedule-month-create-nested-many-without-unit.input';
import { CspScheduleImportBatchCreateNestedManyWithoutUnitInput } from '../csp-schedule-import-batch/csp-schedule-import-batch-create-nested-many-without-unit.input';
import { CspOperationsFacilityCreateNestedOneWithoutScheduleUnitInput } from '../csp-operations-facility/csp-operations-facility-create-nested-one-without-schedule-unit.input';

@InputType()
export class CspScheduleUnitCreateInput {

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

    @Field(() => CspScheduleUnitMemberCreateNestedManyWithoutUnitInput, {nullable:true})
    members?: CspScheduleUnitMemberCreateNestedManyWithoutUnitInput;

    @Field(() => CspScheduleEmployeeCreateNestedManyWithoutUnitInput, {nullable:true})
    employees?: CspScheduleEmployeeCreateNestedManyWithoutUnitInput;

    @Field(() => CspScheduleTeamCreateNestedManyWithoutUnitInput, {nullable:true})
    teams?: CspScheduleTeamCreateNestedManyWithoutUnitInput;

    @Field(() => CspSchedulePostCreateNestedManyWithoutUnitInput, {nullable:true})
    posts?: CspSchedulePostCreateNestedManyWithoutUnitInput;

    @Field(() => CspScheduleShiftTemplateCreateNestedManyWithoutUnitInput, {nullable:true})
    shiftTemplates?: CspScheduleShiftTemplateCreateNestedManyWithoutUnitInput;

    @Field(() => CspScheduleCodeCreateNestedManyWithoutUnitInput, {nullable:true})
    scheduleCodes?: CspScheduleCodeCreateNestedManyWithoutUnitInput;

    @Field(() => CspScheduleRotationCreateNestedManyWithoutUnitInput, {nullable:true})
    rotations?: CspScheduleRotationCreateNestedManyWithoutUnitInput;

    @Field(() => CspCoverageRuleCreateNestedManyWithoutUnitInput, {nullable:true})
    coverageRules?: CspCoverageRuleCreateNestedManyWithoutUnitInput;

    @Field(() => CspScheduleMonthCreateNestedManyWithoutUnitInput, {nullable:true})
    months?: CspScheduleMonthCreateNestedManyWithoutUnitInput;

    @Field(() => CspScheduleImportBatchCreateNestedManyWithoutUnitInput, {nullable:true})
    importBatches?: CspScheduleImportBatchCreateNestedManyWithoutUnitInput;

    @Field(() => CspOperationsFacilityCreateNestedOneWithoutScheduleUnitInput, {nullable:true})
    operationsFacility?: CspOperationsFacilityCreateNestedOneWithoutScheduleUnitInput;
}
