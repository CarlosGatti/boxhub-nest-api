import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleMonthWhereUniqueInput } from './csp-schedule-month-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleMonthCreateWithoutUnitInput } from './csp-schedule-month-create-without-unit.input';

@InputType()
export class CspScheduleMonthCreateOrConnectWithoutUnitInput {

    @Field(() => CspScheduleMonthWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleMonthWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleMonthWhereUniqueInput, 'id' | 'publishedRevisionId' | 'unitId_year_month'>;

    @Field(() => CspScheduleMonthCreateWithoutUnitInput, {nullable:false})
    @Type(() => CspScheduleMonthCreateWithoutUnitInput)
    create!: CspScheduleMonthCreateWithoutUnitInput;
}
