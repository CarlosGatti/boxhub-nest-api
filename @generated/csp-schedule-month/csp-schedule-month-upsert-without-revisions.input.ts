import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleMonthUpdateWithoutRevisionsInput } from './csp-schedule-month-update-without-revisions.input';
import { Type } from 'class-transformer';
import { CspScheduleMonthCreateWithoutRevisionsInput } from './csp-schedule-month-create-without-revisions.input';
import { CspScheduleMonthWhereInput } from './csp-schedule-month-where.input';

@InputType()
export class CspScheduleMonthUpsertWithoutRevisionsInput {

    @Field(() => CspScheduleMonthUpdateWithoutRevisionsInput, {nullable:false})
    @Type(() => CspScheduleMonthUpdateWithoutRevisionsInput)
    update!: CspScheduleMonthUpdateWithoutRevisionsInput;

    @Field(() => CspScheduleMonthCreateWithoutRevisionsInput, {nullable:false})
    @Type(() => CspScheduleMonthCreateWithoutRevisionsInput)
    create!: CspScheduleMonthCreateWithoutRevisionsInput;

    @Field(() => CspScheduleMonthWhereInput, {nullable:true})
    @Type(() => CspScheduleMonthWhereInput)
    where?: CspScheduleMonthWhereInput;
}
