import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAssignmentType } from '../prisma/csp-assignment-type.enum';
import { CspScheduleAbsenceUncheckedCreateNestedManyWithoutAssignmentInput } from '../csp-schedule-absence/csp-schedule-absence-unchecked-create-nested-many-without-assignment.input';
import { CspScheduleReplacementUncheckedCreateNestedManyWithoutOriginalAssignmentInput } from '../csp-schedule-replacement/csp-schedule-replacement-unchecked-create-nested-many-without-original-assignment.input';

@InputType()
export class CspScheduleAssignmentUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    revisionId!: string;

    @Field(() => String, {nullable:false})
    employeeId!: string;

    @Field(() => Date, {nullable:false})
    operationalDate!: Date | string;

    @Field(() => Date, {nullable:false})
    startsAt!: Date | string;

    @Field(() => Date, {nullable:false})
    endsAt!: Date | string;

    @Field(() => String, {nullable:true})
    postId?: string;

    @Field(() => String, {nullable:false})
    shiftTemplateId!: string;

    @Field(() => CspAssignmentType, {nullable:true})
    assignmentType?: keyof typeof CspAssignmentType;

    @Field(() => String, {nullable:true})
    scheduleCode?: string;

    @Field(() => CspScheduleAbsenceUncheckedCreateNestedManyWithoutAssignmentInput, {nullable:true})
    absences?: CspScheduleAbsenceUncheckedCreateNestedManyWithoutAssignmentInput;

    @Field(() => CspScheduleReplacementUncheckedCreateNestedManyWithoutOriginalAssignmentInput, {nullable:true})
    replacementsAsOriginal?: CspScheduleReplacementUncheckedCreateNestedManyWithoutOriginalAssignmentInput;
}
