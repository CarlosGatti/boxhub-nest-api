import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleShiftTemplateWhereInput } from './csp-schedule-shift-template-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspScheduleShiftTemplateArgs {

    @Field(() => CspScheduleShiftTemplateWhereInput, {nullable:true})
    @Type(() => CspScheduleShiftTemplateWhereInput)
    where?: CspScheduleShiftTemplateWhereInput;
}
