import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleMonthCreateManyInput } from './csp-schedule-month-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspScheduleMonthArgs {

    @Field(() => [CspScheduleMonthCreateManyInput], {nullable:false})
    @Type(() => CspScheduleMonthCreateManyInput)
    data!: Array<CspScheduleMonthCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
