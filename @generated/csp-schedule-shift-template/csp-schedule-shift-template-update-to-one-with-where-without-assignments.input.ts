import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleShiftTemplateWhereInput } from './csp-schedule-shift-template-where.input';
import { Type } from 'class-transformer';
import { CspScheduleShiftTemplateUpdateWithoutAssignmentsInput } from './csp-schedule-shift-template-update-without-assignments.input';

@InputType()
export class CspScheduleShiftTemplateUpdateToOneWithWhereWithoutAssignmentsInput {

    @Field(() => CspScheduleShiftTemplateWhereInput, {nullable:true})
    @Type(() => CspScheduleShiftTemplateWhereInput)
    where?: CspScheduleShiftTemplateWhereInput;

    @Field(() => CspScheduleShiftTemplateUpdateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspScheduleShiftTemplateUpdateWithoutAssignmentsInput)
    data!: CspScheduleShiftTemplateUpdateWithoutAssignmentsInput;
}
