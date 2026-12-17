import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleMonthWhereUniqueInput } from './csp-schedule-month-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleMonthUpdateWithoutUnitInput } from './csp-schedule-month-update-without-unit.input';

@InputType()
export class CspScheduleMonthUpdateWithWhereUniqueWithoutUnitInput {

    @Field(() => CspScheduleMonthWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleMonthWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleMonthWhereUniqueInput, 'id' | 'publishedRevisionId' | 'unitId_year_month'>;

    @Field(() => CspScheduleMonthUpdateWithoutUnitInput, {nullable:false})
    @Type(() => CspScheduleMonthUpdateWithoutUnitInput)
    data!: CspScheduleMonthUpdateWithoutUnitInput;
}
