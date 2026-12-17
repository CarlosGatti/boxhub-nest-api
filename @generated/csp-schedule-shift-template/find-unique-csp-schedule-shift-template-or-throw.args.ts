import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleShiftTemplateWhereUniqueInput } from './csp-schedule-shift-template-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCspScheduleShiftTemplateOrThrowArgs {

    @Field(() => CspScheduleShiftTemplateWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleShiftTemplateWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleShiftTemplateWhereUniqueInput, 'id' | 'unitId_code'>;
}
