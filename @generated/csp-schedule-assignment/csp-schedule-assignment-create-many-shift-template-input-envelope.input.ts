import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentCreateManyShiftTemplateInput } from './csp-schedule-assignment-create-many-shift-template.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleAssignmentCreateManyShiftTemplateInputEnvelope {

    @Field(() => [CspScheduleAssignmentCreateManyShiftTemplateInput], {nullable:false})
    @Type(() => CspScheduleAssignmentCreateManyShiftTemplateInput)
    data!: Array<CspScheduleAssignmentCreateManyShiftTemplateInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
