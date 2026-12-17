import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAssignmentType } from '../prisma/csp-assignment-type.enum';
import { CspScheduleRevisionCreateNestedOneWithoutAssignmentsInput } from '../csp-schedule-revision/csp-schedule-revision-create-nested-one-without-assignments.input';
import { CspScheduleEmployeeCreateNestedOneWithoutAssignmentsInput } from '../csp-schedule-employee/csp-schedule-employee-create-nested-one-without-assignments.input';
import { CspSchedulePostCreateNestedOneWithoutAssignmentsInput } from '../csp-schedule-post/csp-schedule-post-create-nested-one-without-assignments.input';
import { CspScheduleShiftTemplateCreateNestedOneWithoutAssignmentsInput } from '../csp-schedule-shift-template/csp-schedule-shift-template-create-nested-one-without-assignments.input';
import { CspScheduleAbsenceCreateNestedManyWithoutAssignmentInput } from '../csp-schedule-absence/csp-schedule-absence-create-nested-many-without-assignment.input';
import { CspScheduleReplacementCreateNestedManyWithoutOriginalAssignmentInput } from '../csp-schedule-replacement/csp-schedule-replacement-create-nested-many-without-original-assignment.input';

@InputType()
export class CspScheduleAssignmentCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => Date, {nullable:false})
    operationalDate!: Date | string;

    @Field(() => Date, {nullable:false})
    startsAt!: Date | string;

    @Field(() => Date, {nullable:false})
    endsAt!: Date | string;

    @Field(() => CspAssignmentType, {nullable:true})
    assignmentType?: keyof typeof CspAssignmentType;

    @Field(() => String, {nullable:true})
    scheduleCode?: string;

    @Field(() => CspScheduleRevisionCreateNestedOneWithoutAssignmentsInput, {nullable:false})
    revision!: CspScheduleRevisionCreateNestedOneWithoutAssignmentsInput;

    @Field(() => CspScheduleEmployeeCreateNestedOneWithoutAssignmentsInput, {nullable:false})
    employee!: CspScheduleEmployeeCreateNestedOneWithoutAssignmentsInput;

    @Field(() => CspSchedulePostCreateNestedOneWithoutAssignmentsInput, {nullable:true})
    post?: CspSchedulePostCreateNestedOneWithoutAssignmentsInput;

    @Field(() => CspScheduleShiftTemplateCreateNestedOneWithoutAssignmentsInput, {nullable:false})
    shiftTemplate!: CspScheduleShiftTemplateCreateNestedOneWithoutAssignmentsInput;

    @Field(() => CspScheduleAbsenceCreateNestedManyWithoutAssignmentInput, {nullable:true})
    absences?: CspScheduleAbsenceCreateNestedManyWithoutAssignmentInput;

    @Field(() => CspScheduleReplacementCreateNestedManyWithoutOriginalAssignmentInput, {nullable:true})
    replacementsAsOriginal?: CspScheduleReplacementCreateNestedManyWithoutOriginalAssignmentInput;
}
