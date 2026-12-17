import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleShiftTemplateCreateManyUnitInput } from './csp-schedule-shift-template-create-many-unit.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleShiftTemplateCreateManyUnitInputEnvelope {

    @Field(() => [CspScheduleShiftTemplateCreateManyUnitInput], {nullable:false})
    @Type(() => CspScheduleShiftTemplateCreateManyUnitInput)
    data!: Array<CspScheduleShiftTemplateCreateManyUnitInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
