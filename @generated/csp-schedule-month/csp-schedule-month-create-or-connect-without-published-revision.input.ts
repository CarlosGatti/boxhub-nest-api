import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleMonthWhereUniqueInput } from './csp-schedule-month-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleMonthCreateWithoutPublishedRevisionInput } from './csp-schedule-month-create-without-published-revision.input';

@InputType()
export class CspScheduleMonthCreateOrConnectWithoutPublishedRevisionInput {

    @Field(() => CspScheduleMonthWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleMonthWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleMonthWhereUniqueInput, 'id' | 'publishedRevisionId' | 'unitId_year_month'>;

    @Field(() => CspScheduleMonthCreateWithoutPublishedRevisionInput, {nullable:false})
    @Type(() => CspScheduleMonthCreateWithoutPublishedRevisionInput)
    create!: CspScheduleMonthCreateWithoutPublishedRevisionInput;
}
