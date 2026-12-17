import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleMonthCreateWithoutPublishedRevisionInput } from './csp-schedule-month-create-without-published-revision.input';
import { Type } from 'class-transformer';
import { CspScheduleMonthCreateOrConnectWithoutPublishedRevisionInput } from './csp-schedule-month-create-or-connect-without-published-revision.input';
import { Prisma } from '@prisma/client';
import { CspScheduleMonthWhereUniqueInput } from './csp-schedule-month-where-unique.input';

@InputType()
export class CspScheduleMonthUncheckedCreateNestedOneWithoutPublishedRevisionInput {

    @Field(() => CspScheduleMonthCreateWithoutPublishedRevisionInput, {nullable:true})
    @Type(() => CspScheduleMonthCreateWithoutPublishedRevisionInput)
    create?: CspScheduleMonthCreateWithoutPublishedRevisionInput;

    @Field(() => CspScheduleMonthCreateOrConnectWithoutPublishedRevisionInput, {nullable:true})
    @Type(() => CspScheduleMonthCreateOrConnectWithoutPublishedRevisionInput)
    connectOrCreate?: CspScheduleMonthCreateOrConnectWithoutPublishedRevisionInput;

    @Field(() => CspScheduleMonthWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleMonthWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleMonthWhereUniqueInput, 'id' | 'publishedRevisionId' | 'unitId_year_month'>;
}
