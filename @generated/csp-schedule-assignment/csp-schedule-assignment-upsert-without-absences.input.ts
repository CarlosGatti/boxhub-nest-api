import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentUpdateWithoutAbsencesInput } from './csp-schedule-assignment-update-without-absences.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentCreateWithoutAbsencesInput } from './csp-schedule-assignment-create-without-absences.input';
import { CspScheduleAssignmentWhereInput } from './csp-schedule-assignment-where.input';

@InputType()
export class CspScheduleAssignmentUpsertWithoutAbsencesInput {

    @Field(() => CspScheduleAssignmentUpdateWithoutAbsencesInput, {nullable:false})
    @Type(() => CspScheduleAssignmentUpdateWithoutAbsencesInput)
    update!: CspScheduleAssignmentUpdateWithoutAbsencesInput;

    @Field(() => CspScheduleAssignmentCreateWithoutAbsencesInput, {nullable:false})
    @Type(() => CspScheduleAssignmentCreateWithoutAbsencesInput)
    create!: CspScheduleAssignmentCreateWithoutAbsencesInput;

    @Field(() => CspScheduleAssignmentWhereInput, {nullable:true})
    @Type(() => CspScheduleAssignmentWhereInput)
    where?: CspScheduleAssignmentWhereInput;
}
