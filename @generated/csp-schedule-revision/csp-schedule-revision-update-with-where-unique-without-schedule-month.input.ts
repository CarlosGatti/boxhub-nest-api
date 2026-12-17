import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionUpdateWithoutScheduleMonthInput } from './csp-schedule-revision-update-without-schedule-month.input';

@InputType()
export class CspScheduleRevisionUpdateWithWhereUniqueWithoutScheduleMonthInput {

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;

    @Field(() => CspScheduleRevisionUpdateWithoutScheduleMonthInput, {nullable:false})
    @Type(() => CspScheduleRevisionUpdateWithoutScheduleMonthInput)
    data!: CspScheduleRevisionUpdateWithoutScheduleMonthInput;
}
