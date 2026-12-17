import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitUpdateWithoutShiftTemplatesInput } from './csp-schedule-unit-update-without-shift-templates.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateWithoutShiftTemplatesInput } from './csp-schedule-unit-create-without-shift-templates.input';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';

@InputType()
export class CspScheduleUnitUpsertWithoutShiftTemplatesInput {

    @Field(() => CspScheduleUnitUpdateWithoutShiftTemplatesInput, {nullable:false})
    @Type(() => CspScheduleUnitUpdateWithoutShiftTemplatesInput)
    update!: CspScheduleUnitUpdateWithoutShiftTemplatesInput;

    @Field(() => CspScheduleUnitCreateWithoutShiftTemplatesInput, {nullable:false})
    @Type(() => CspScheduleUnitCreateWithoutShiftTemplatesInput)
    create!: CspScheduleUnitCreateWithoutShiftTemplatesInput;

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    where?: CspScheduleUnitWhereInput;
}
