import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleShiftTemplateWhereUniqueInput } from './csp-schedule-shift-template-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleShiftTemplateCreateInput } from './csp-schedule-shift-template-create.input';
import { CspScheduleShiftTemplateUpdateInput } from './csp-schedule-shift-template-update.input';

@ArgsType()
export class UpsertOneCspScheduleShiftTemplateArgs {

    @Field(() => CspScheduleShiftTemplateWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleShiftTemplateWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleShiftTemplateWhereUniqueInput, 'id' | 'unitId_code'>;

    @Field(() => CspScheduleShiftTemplateCreateInput, {nullable:false})
    @Type(() => CspScheduleShiftTemplateCreateInput)
    create!: CspScheduleShiftTemplateCreateInput;

    @Field(() => CspScheduleShiftTemplateUpdateInput, {nullable:false})
    @Type(() => CspScheduleShiftTemplateUpdateInput)
    update!: CspScheduleShiftTemplateUpdateInput;
}
