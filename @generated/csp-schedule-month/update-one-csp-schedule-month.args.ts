import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleMonthUpdateInput } from './csp-schedule-month-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspScheduleMonthWhereUniqueInput } from './csp-schedule-month-where-unique.input';

@ArgsType()
export class UpdateOneCspScheduleMonthArgs {

    @Field(() => CspScheduleMonthUpdateInput, {nullable:false})
    @Type(() => CspScheduleMonthUpdateInput)
    data!: CspScheduleMonthUpdateInput;

    @Field(() => CspScheduleMonthWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleMonthWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleMonthWhereUniqueInput, 'id' | 'publishedRevisionId' | 'unitId_year_month'>;
}
