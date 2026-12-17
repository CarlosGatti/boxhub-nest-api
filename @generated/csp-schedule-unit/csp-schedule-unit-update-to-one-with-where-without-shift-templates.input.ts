import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitUpdateWithoutShiftTemplatesInput } from './csp-schedule-unit-update-without-shift-templates.input';

@InputType()
export class CspScheduleUnitUpdateToOneWithWhereWithoutShiftTemplatesInput {

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    where?: CspScheduleUnitWhereInput;

    @Field(() => CspScheduleUnitUpdateWithoutShiftTemplatesInput, {nullable:false})
    @Type(() => CspScheduleUnitUpdateWithoutShiftTemplatesInput)
    data!: CspScheduleUnitUpdateWithoutShiftTemplatesInput;
}
