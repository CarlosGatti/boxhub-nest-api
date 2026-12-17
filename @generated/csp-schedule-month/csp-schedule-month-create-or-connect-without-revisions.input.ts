import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleMonthWhereUniqueInput } from './csp-schedule-month-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleMonthCreateWithoutRevisionsInput } from './csp-schedule-month-create-without-revisions.input';

@InputType()
export class CspScheduleMonthCreateOrConnectWithoutRevisionsInput {

    @Field(() => CspScheduleMonthWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleMonthWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleMonthWhereUniqueInput, 'id' | 'publishedRevisionId' | 'unitId_year_month'>;

    @Field(() => CspScheduleMonthCreateWithoutRevisionsInput, {nullable:false})
    @Type(() => CspScheduleMonthCreateWithoutRevisionsInput)
    create!: CspScheduleMonthCreateWithoutRevisionsInput;
}
