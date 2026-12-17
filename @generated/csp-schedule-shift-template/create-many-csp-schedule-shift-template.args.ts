import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleShiftTemplateCreateManyInput } from './csp-schedule-shift-template-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspScheduleShiftTemplateArgs {

    @Field(() => [CspScheduleShiftTemplateCreateManyInput], {nullable:false})
    @Type(() => CspScheduleShiftTemplateCreateManyInput)
    data!: Array<CspScheduleShiftTemplateCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
