import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleMonthUpdateWithoutPublishedRevisionInput } from './csp-schedule-month-update-without-published-revision.input';
import { Type } from 'class-transformer';
import { CspScheduleMonthCreateWithoutPublishedRevisionInput } from './csp-schedule-month-create-without-published-revision.input';
import { CspScheduleMonthWhereInput } from './csp-schedule-month-where.input';

@InputType()
export class CspScheduleMonthUpsertWithoutPublishedRevisionInput {

    @Field(() => CspScheduleMonthUpdateWithoutPublishedRevisionInput, {nullable:false})
    @Type(() => CspScheduleMonthUpdateWithoutPublishedRevisionInput)
    update!: CspScheduleMonthUpdateWithoutPublishedRevisionInput;

    @Field(() => CspScheduleMonthCreateWithoutPublishedRevisionInput, {nullable:false})
    @Type(() => CspScheduleMonthCreateWithoutPublishedRevisionInput)
    create!: CspScheduleMonthCreateWithoutPublishedRevisionInput;

    @Field(() => CspScheduleMonthWhereInput, {nullable:true})
    @Type(() => CspScheduleMonthWhereInput)
    where?: CspScheduleMonthWhereInput;
}
