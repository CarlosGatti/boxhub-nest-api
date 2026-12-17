import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAbsenceType } from '../prisma/csp-absence-type.enum';
import { CspScheduleRevisionCreateNestedOneWithoutAbsencesInput } from '../csp-schedule-revision/csp-schedule-revision-create-nested-one-without-absences.input';
import { CspScheduleAssignmentCreateNestedOneWithoutAbsencesInput } from '../csp-schedule-assignment/csp-schedule-assignment-create-nested-one-without-absences.input';

@InputType()
export class CspScheduleAbsenceCreateWithoutReplacementsInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspAbsenceType, {nullable:true})
    absenceType?: keyof typeof CspAbsenceType;

    @Field(() => String, {nullable:true})
    note?: string;

    @Field(() => CspScheduleRevisionCreateNestedOneWithoutAbsencesInput, {nullable:false})
    revision!: CspScheduleRevisionCreateNestedOneWithoutAbsencesInput;

    @Field(() => CspScheduleAssignmentCreateNestedOneWithoutAbsencesInput, {nullable:false})
    assignment!: CspScheduleAssignmentCreateNestedOneWithoutAbsencesInput;
}
