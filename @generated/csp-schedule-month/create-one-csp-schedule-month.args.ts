import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleMonthCreateInput } from './csp-schedule-month-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspScheduleMonthArgs {

    @Field(() => CspScheduleMonthCreateInput, {nullable:false})
    @Type(() => CspScheduleMonthCreateInput)
    data!: CspScheduleMonthCreateInput;
}
