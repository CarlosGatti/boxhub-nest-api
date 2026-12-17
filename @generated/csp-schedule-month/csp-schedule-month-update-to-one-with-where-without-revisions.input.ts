import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleMonthWhereInput } from './csp-schedule-month-where.input';
import { Type } from 'class-transformer';
import { CspScheduleMonthUpdateWithoutRevisionsInput } from './csp-schedule-month-update-without-revisions.input';

@InputType()
export class CspScheduleMonthUpdateToOneWithWhereWithoutRevisionsInput {

    @Field(() => CspScheduleMonthWhereInput, {nullable:true})
    @Type(() => CspScheduleMonthWhereInput)
    where?: CspScheduleMonthWhereInput;

    @Field(() => CspScheduleMonthUpdateWithoutRevisionsInput, {nullable:false})
    @Type(() => CspScheduleMonthUpdateWithoutRevisionsInput)
    data!: CspScheduleMonthUpdateWithoutRevisionsInput;
}
