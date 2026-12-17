import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAbsenceType } from '../prisma/csp-absence-type.enum';
import { CspScheduleReplacementUncheckedCreateNestedManyWithoutAbsenceInput } from '../csp-schedule-replacement/csp-schedule-replacement-unchecked-create-nested-many-without-absence.input';

@InputType()
export class CspScheduleAbsenceUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    revisionId!: string;

    @Field(() => String, {nullable:false})
    assignmentId!: string;

    @Field(() => CspAbsenceType, {nullable:true})
    absenceType?: keyof typeof CspAbsenceType;

    @Field(() => String, {nullable:true})
    note?: string;

    @Field(() => CspScheduleReplacementUncheckedCreateNestedManyWithoutAbsenceInput, {nullable:true})
    replacements?: CspScheduleReplacementUncheckedCreateNestedManyWithoutAbsenceInput;
}
