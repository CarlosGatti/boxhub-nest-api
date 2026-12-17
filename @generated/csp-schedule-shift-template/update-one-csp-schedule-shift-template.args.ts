import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleShiftTemplateUpdateInput } from './csp-schedule-shift-template-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspScheduleShiftTemplateWhereUniqueInput } from './csp-schedule-shift-template-where-unique.input';

@ArgsType()
export class UpdateOneCspScheduleShiftTemplateArgs {

    @Field(() => CspScheduleShiftTemplateUpdateInput, {nullable:false})
    @Type(() => CspScheduleShiftTemplateUpdateInput)
    data!: CspScheduleShiftTemplateUpdateInput;

    @Field(() => CspScheduleShiftTemplateWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleShiftTemplateWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleShiftTemplateWhereUniqueInput, 'id' | 'unitId_code'>;
}
