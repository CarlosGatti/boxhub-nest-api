import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleShiftTemplateCreateInput } from './csp-schedule-shift-template-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspScheduleShiftTemplateArgs {

    @Field(() => CspScheduleShiftTemplateCreateInput, {nullable:false})
    @Type(() => CspScheduleShiftTemplateCreateInput)
    data!: CspScheduleShiftTemplateCreateInput;
}
