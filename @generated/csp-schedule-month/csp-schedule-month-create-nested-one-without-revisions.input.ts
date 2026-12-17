import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleMonthCreateWithoutRevisionsInput } from './csp-schedule-month-create-without-revisions.input';
import { Type } from 'class-transformer';
import { CspScheduleMonthCreateOrConnectWithoutRevisionsInput } from './csp-schedule-month-create-or-connect-without-revisions.input';
import { Prisma } from '@prisma/client';
import { CspScheduleMonthWhereUniqueInput } from './csp-schedule-month-where-unique.input';

@InputType()
export class CspScheduleMonthCreateNestedOneWithoutRevisionsInput {

    @Field(() => CspScheduleMonthCreateWithoutRevisionsInput, {nullable:true})
    @Type(() => CspScheduleMonthCreateWithoutRevisionsInput)
    create?: CspScheduleMonthCreateWithoutRevisionsInput;

    @Field(() => CspScheduleMonthCreateOrConnectWithoutRevisionsInput, {nullable:true})
    @Type(() => CspScheduleMonthCreateOrConnectWithoutRevisionsInput)
    connectOrCreate?: CspScheduleMonthCreateOrConnectWithoutRevisionsInput;

    @Field(() => CspScheduleMonthWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleMonthWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleMonthWhereUniqueInput, 'id' | 'publishedRevisionId' | 'unitId_year_month'>;
}
