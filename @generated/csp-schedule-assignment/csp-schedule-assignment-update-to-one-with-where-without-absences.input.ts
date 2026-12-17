import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentWhereInput } from './csp-schedule-assignment-where.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentUpdateWithoutAbsencesInput } from './csp-schedule-assignment-update-without-absences.input';

@InputType()
export class CspScheduleAssignmentUpdateToOneWithWhereWithoutAbsencesInput {

    @Field(() => CspScheduleAssignmentWhereInput, {nullable:true})
    @Type(() => CspScheduleAssignmentWhereInput)
    where?: CspScheduleAssignmentWhereInput;

    @Field(() => CspScheduleAssignmentUpdateWithoutAbsencesInput, {nullable:false})
    @Type(() => CspScheduleAssignmentUpdateWithoutAbsencesInput)
    data!: CspScheduleAssignmentUpdateWithoutAbsencesInput;
}
