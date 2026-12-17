import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateNestedOneWithoutReplacementsInput } from '../csp-schedule-revision/csp-schedule-revision-create-nested-one-without-replacements.input';
import { CspScheduleAssignmentCreateNestedOneWithoutReplacementsAsOriginalInput } from '../csp-schedule-assignment/csp-schedule-assignment-create-nested-one-without-replacements-as-original.input';
import { CspScheduleEmployeeCreateNestedOneWithoutReplacementsAsCoverInput } from '../csp-schedule-employee/csp-schedule-employee-create-nested-one-without-replacements-as-cover.input';

@InputType()
export class CspScheduleReplacementCreateWithoutAbsenceInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    coverAssignmentId?: string;

    @Field(() => String, {nullable:true})
    note?: string;

    @Field(() => CspScheduleRevisionCreateNestedOneWithoutReplacementsInput, {nullable:false})
    revision!: CspScheduleRevisionCreateNestedOneWithoutReplacementsInput;

    @Field(() => CspScheduleAssignmentCreateNestedOneWithoutReplacementsAsOriginalInput, {nullable:false})
    originalAssignment!: CspScheduleAssignmentCreateNestedOneWithoutReplacementsAsOriginalInput;

    @Field(() => CspScheduleEmployeeCreateNestedOneWithoutReplacementsAsCoverInput, {nullable:false})
    coverEmployee!: CspScheduleEmployeeCreateNestedOneWithoutReplacementsAsCoverInput;
}
