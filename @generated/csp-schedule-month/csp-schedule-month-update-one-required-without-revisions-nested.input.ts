import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleMonthCreateWithoutRevisionsInput } from './csp-schedule-month-create-without-revisions.input';
import { Type } from 'class-transformer';
import { CspScheduleMonthCreateOrConnectWithoutRevisionsInput } from './csp-schedule-month-create-or-connect-without-revisions.input';
import { CspScheduleMonthUpsertWithoutRevisionsInput } from './csp-schedule-month-upsert-without-revisions.input';
import { Prisma } from '@prisma/client';
import { CspScheduleMonthWhereUniqueInput } from './csp-schedule-month-where-unique.input';
import { CspScheduleMonthUpdateToOneWithWhereWithoutRevisionsInput } from './csp-schedule-month-update-to-one-with-where-without-revisions.input';

@InputType()
export class CspScheduleMonthUpdateOneRequiredWithoutRevisionsNestedInput {

    @Field(() => CspScheduleMonthCreateWithoutRevisionsInput, {nullable:true})
    @Type(() => CspScheduleMonthCreateWithoutRevisionsInput)
    create?: CspScheduleMonthCreateWithoutRevisionsInput;

    @Field(() => CspScheduleMonthCreateOrConnectWithoutRevisionsInput, {nullable:true})
    @Type(() => CspScheduleMonthCreateOrConnectWithoutRevisionsInput)
    connectOrCreate?: CspScheduleMonthCreateOrConnectWithoutRevisionsInput;

    @Field(() => CspScheduleMonthUpsertWithoutRevisionsInput, {nullable:true})
    @Type(() => CspScheduleMonthUpsertWithoutRevisionsInput)
    upsert?: CspScheduleMonthUpsertWithoutRevisionsInput;

    @Field(() => CspScheduleMonthWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleMonthWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleMonthWhereUniqueInput, 'id' | 'publishedRevisionId' | 'unitId_year_month'>;

    @Field(() => CspScheduleMonthUpdateToOneWithWhereWithoutRevisionsInput, {nullable:true})
    @Type(() => CspScheduleMonthUpdateToOneWithWhereWithoutRevisionsInput)
    update?: CspScheduleMonthUpdateToOneWithWhereWithoutRevisionsInput;
}
