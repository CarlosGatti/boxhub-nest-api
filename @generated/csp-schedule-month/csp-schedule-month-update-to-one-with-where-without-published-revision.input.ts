import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleMonthWhereInput } from './csp-schedule-month-where.input';
import { Type } from 'class-transformer';
import { CspScheduleMonthUpdateWithoutPublishedRevisionInput } from './csp-schedule-month-update-without-published-revision.input';

@InputType()
export class CspScheduleMonthUpdateToOneWithWhereWithoutPublishedRevisionInput {

    @Field(() => CspScheduleMonthWhereInput, {nullable:true})
    @Type(() => CspScheduleMonthWhereInput)
    where?: CspScheduleMonthWhereInput;

    @Field(() => CspScheduleMonthUpdateWithoutPublishedRevisionInput, {nullable:false})
    @Type(() => CspScheduleMonthUpdateWithoutPublishedRevisionInput)
    data!: CspScheduleMonthUpdateWithoutPublishedRevisionInput;
}
