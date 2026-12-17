import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleShiftTemplateWhereUniqueInput } from './csp-schedule-shift-template-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleShiftTemplateUpdateWithoutUnitInput } from './csp-schedule-shift-template-update-without-unit.input';
import { CspScheduleShiftTemplateCreateWithoutUnitInput } from './csp-schedule-shift-template-create-without-unit.input';

@InputType()
export class CspScheduleShiftTemplateUpsertWithWhereUniqueWithoutUnitInput {

    @Field(() => CspScheduleShiftTemplateWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleShiftTemplateWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleShiftTemplateWhereUniqueInput, 'id' | 'unitId_code'>;

    @Field(() => CspScheduleShiftTemplateUpdateWithoutUnitInput, {nullable:false})
    @Type(() => CspScheduleShiftTemplateUpdateWithoutUnitInput)
    update!: CspScheduleShiftTemplateUpdateWithoutUnitInput;

    @Field(() => CspScheduleShiftTemplateCreateWithoutUnitInput, {nullable:false})
    @Type(() => CspScheduleShiftTemplateCreateWithoutUnitInput)
    create!: CspScheduleShiftTemplateCreateWithoutUnitInput;
}
