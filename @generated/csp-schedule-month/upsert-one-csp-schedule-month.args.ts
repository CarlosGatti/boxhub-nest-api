import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleMonthWhereUniqueInput } from './csp-schedule-month-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleMonthCreateInput } from './csp-schedule-month-create.input';
import { CspScheduleMonthUpdateInput } from './csp-schedule-month-update.input';

@ArgsType()
export class UpsertOneCspScheduleMonthArgs {

    @Field(() => CspScheduleMonthWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleMonthWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleMonthWhereUniqueInput, 'id' | 'publishedRevisionId' | 'unitId_year_month'>;

    @Field(() => CspScheduleMonthCreateInput, {nullable:false})
    @Type(() => CspScheduleMonthCreateInput)
    create!: CspScheduleMonthCreateInput;

    @Field(() => CspScheduleMonthUpdateInput, {nullable:false})
    @Type(() => CspScheduleMonthUpdateInput)
    update!: CspScheduleMonthUpdateInput;
}
