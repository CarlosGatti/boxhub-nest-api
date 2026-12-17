import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleMonthCreateWithoutPublishedRevisionInput } from './csp-schedule-month-create-without-published-revision.input';
import { Type } from 'class-transformer';
import { CspScheduleMonthCreateOrConnectWithoutPublishedRevisionInput } from './csp-schedule-month-create-or-connect-without-published-revision.input';
import { CspScheduleMonthUpsertWithoutPublishedRevisionInput } from './csp-schedule-month-upsert-without-published-revision.input';
import { CspScheduleMonthWhereInput } from './csp-schedule-month-where.input';
import { Prisma } from '@prisma/client';
import { CspScheduleMonthWhereUniqueInput } from './csp-schedule-month-where-unique.input';
import { CspScheduleMonthUpdateToOneWithWhereWithoutPublishedRevisionInput } from './csp-schedule-month-update-to-one-with-where-without-published-revision.input';

@InputType()
export class CspScheduleMonthUncheckedUpdateOneWithoutPublishedRevisionNestedInput {

    @Field(() => CspScheduleMonthCreateWithoutPublishedRevisionInput, {nullable:true})
    @Type(() => CspScheduleMonthCreateWithoutPublishedRevisionInput)
    create?: CspScheduleMonthCreateWithoutPublishedRevisionInput;

    @Field(() => CspScheduleMonthCreateOrConnectWithoutPublishedRevisionInput, {nullable:true})
    @Type(() => CspScheduleMonthCreateOrConnectWithoutPublishedRevisionInput)
    connectOrCreate?: CspScheduleMonthCreateOrConnectWithoutPublishedRevisionInput;

    @Field(() => CspScheduleMonthUpsertWithoutPublishedRevisionInput, {nullable:true})
    @Type(() => CspScheduleMonthUpsertWithoutPublishedRevisionInput)
    upsert?: CspScheduleMonthUpsertWithoutPublishedRevisionInput;

    @Field(() => CspScheduleMonthWhereInput, {nullable:true})
    @Type(() => CspScheduleMonthWhereInput)
    disconnect?: CspScheduleMonthWhereInput;

    @Field(() => CspScheduleMonthWhereInput, {nullable:true})
    @Type(() => CspScheduleMonthWhereInput)
    delete?: CspScheduleMonthWhereInput;

    @Field(() => CspScheduleMonthWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleMonthWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleMonthWhereUniqueInput, 'id' | 'publishedRevisionId' | 'unitId_year_month'>;

    @Field(() => CspScheduleMonthUpdateToOneWithWhereWithoutPublishedRevisionInput, {nullable:true})
    @Type(() => CspScheduleMonthUpdateToOneWithWhereWithoutPublishedRevisionInput)
    update?: CspScheduleMonthUpdateToOneWithWhereWithoutPublishedRevisionInput;
}
