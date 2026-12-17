import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleMonthUpdateManyMutationInput } from './csp-schedule-month-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspScheduleMonthWhereInput } from './csp-schedule-month-where.input';

@ArgsType()
export class UpdateManyCspScheduleMonthArgs {

    @Field(() => CspScheduleMonthUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleMonthUpdateManyMutationInput)
    data!: CspScheduleMonthUpdateManyMutationInput;

    @Field(() => CspScheduleMonthWhereInput, {nullable:true})
    @Type(() => CspScheduleMonthWhereInput)
    where?: CspScheduleMonthWhereInput;
}
