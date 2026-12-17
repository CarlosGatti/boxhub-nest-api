import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleShiftTemplateUpdateWithoutAssignmentsInput } from './csp-schedule-shift-template-update-without-assignments.input';
import { Type } from 'class-transformer';
import { CspScheduleShiftTemplateCreateWithoutAssignmentsInput } from './csp-schedule-shift-template-create-without-assignments.input';
import { CspScheduleShiftTemplateWhereInput } from './csp-schedule-shift-template-where.input';

@InputType()
export class CspScheduleShiftTemplateUpsertWithoutAssignmentsInput {

    @Field(() => CspScheduleShiftTemplateUpdateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspScheduleShiftTemplateUpdateWithoutAssignmentsInput)
    update!: CspScheduleShiftTemplateUpdateWithoutAssignmentsInput;

    @Field(() => CspScheduleShiftTemplateCreateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspScheduleShiftTemplateCreateWithoutAssignmentsInput)
    create!: CspScheduleShiftTemplateCreateWithoutAssignmentsInput;

    @Field(() => CspScheduleShiftTemplateWhereInput, {nullable:true})
    @Type(() => CspScheduleShiftTemplateWhereInput)
    where?: CspScheduleShiftTemplateWhereInput;
}
