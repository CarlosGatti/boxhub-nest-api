import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionUpdateWithoutScheduleMonthInput } from './csp-schedule-revision-update-without-schedule-month.input';
import { CspScheduleRevisionCreateWithoutScheduleMonthInput } from './csp-schedule-revision-create-without-schedule-month.input';

@InputType()
export class CspScheduleRevisionUpsertWithWhereUniqueWithoutScheduleMonthInput {

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;

    @Field(() => CspScheduleRevisionUpdateWithoutScheduleMonthInput, {nullable:false})
    @Type(() => CspScheduleRevisionUpdateWithoutScheduleMonthInput)
    update!: CspScheduleRevisionUpdateWithoutScheduleMonthInput;

    @Field(() => CspScheduleRevisionCreateWithoutScheduleMonthInput, {nullable:false})
    @Type(() => CspScheduleRevisionCreateWithoutScheduleMonthInput)
    create!: CspScheduleRevisionCreateWithoutScheduleMonthInput;
}
