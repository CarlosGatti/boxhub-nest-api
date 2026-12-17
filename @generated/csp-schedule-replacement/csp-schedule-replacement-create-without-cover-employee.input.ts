import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateNestedOneWithoutReplacementsInput } from '../csp-schedule-revision/csp-schedule-revision-create-nested-one-without-replacements.input';
import { CspScheduleAbsenceCreateNestedOneWithoutReplacementsInput } from '../csp-schedule-absence/csp-schedule-absence-create-nested-one-without-replacements.input';
import { CspScheduleAssignmentCreateNestedOneWithoutReplacementsAsOriginalInput } from '../csp-schedule-assignment/csp-schedule-assignment-create-nested-one-without-replacements-as-original.input';

@InputType()
export class CspScheduleReplacementCreateWithoutCoverEmployeeInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    coverAssignmentId?: string;

    @Field(() => String, {nullable:true})
    note?: string;

    @Field(() => CspScheduleRevisionCreateNestedOneWithoutReplacementsInput, {nullable:false})
    revision!: CspScheduleRevisionCreateNestedOneWithoutReplacementsInput;

    @Field(() => CspScheduleAbsenceCreateNestedOneWithoutReplacementsInput, {nullable:false})
    absence!: CspScheduleAbsenceCreateNestedOneWithoutReplacementsInput;

    @Field(() => CspScheduleAssignmentCreateNestedOneWithoutReplacementsAsOriginalInput, {nullable:false})
    originalAssignment!: CspScheduleAssignmentCreateNestedOneWithoutReplacementsAsOriginalInput;
}
