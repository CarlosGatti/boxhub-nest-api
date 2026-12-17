import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateWithoutPublishedForMonthInput } from './csp-schedule-revision-create-without-published-for-month.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateOrConnectWithoutPublishedForMonthInput } from './csp-schedule-revision-create-or-connect-without-published-for-month.input';
import { CspScheduleRevisionUpsertWithoutPublishedForMonthInput } from './csp-schedule-revision-upsert-without-published-for-month.input';
import { CspScheduleRevisionWhereInput } from './csp-schedule-revision-where.input';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';
import { CspScheduleRevisionUpdateToOneWithWhereWithoutPublishedForMonthInput } from './csp-schedule-revision-update-to-one-with-where-without-published-for-month.input';

@InputType()
export class CspScheduleRevisionUpdateOneWithoutPublishedForMonthNestedInput {

    @Field(() => CspScheduleRevisionCreateWithoutPublishedForMonthInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateWithoutPublishedForMonthInput)
    create?: CspScheduleRevisionCreateWithoutPublishedForMonthInput;

    @Field(() => CspScheduleRevisionCreateOrConnectWithoutPublishedForMonthInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateOrConnectWithoutPublishedForMonthInput)
    connectOrCreate?: CspScheduleRevisionCreateOrConnectWithoutPublishedForMonthInput;

    @Field(() => CspScheduleRevisionUpsertWithoutPublishedForMonthInput, {nullable:true})
    @Type(() => CspScheduleRevisionUpsertWithoutPublishedForMonthInput)
    upsert?: CspScheduleRevisionUpsertWithoutPublishedForMonthInput;

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    disconnect?: CspScheduleRevisionWhereInput;

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    delete?: CspScheduleRevisionWhereInput;

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;

    @Field(() => CspScheduleRevisionUpdateToOneWithWhereWithoutPublishedForMonthInput, {nullable:true})
    @Type(() => CspScheduleRevisionUpdateToOneWithWhereWithoutPublishedForMonthInput)
    update?: CspScheduleRevisionUpdateToOneWithWhereWithoutPublishedForMonthInput;
}
