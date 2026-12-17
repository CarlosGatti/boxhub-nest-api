import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleMonthScalarWhereInput } from './csp-schedule-month-scalar-where.input';
import { Type } from 'class-transformer';
import { CspScheduleMonthUpdateManyMutationInput } from './csp-schedule-month-update-many-mutation.input';

@InputType()
export class CspScheduleMonthUpdateManyWithWhereWithoutUnitInput {

    @Field(() => CspScheduleMonthScalarWhereInput, {nullable:false})
    @Type(() => CspScheduleMonthScalarWhereInput)
    where!: CspScheduleMonthScalarWhereInput;

    @Field(() => CspScheduleMonthUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleMonthUpdateManyMutationInput)
    data!: CspScheduleMonthUpdateManyMutationInput;
}
