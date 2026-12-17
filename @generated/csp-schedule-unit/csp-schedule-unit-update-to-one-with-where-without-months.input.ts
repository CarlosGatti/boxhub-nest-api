import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitUpdateWithoutMonthsInput } from './csp-schedule-unit-update-without-months.input';

@InputType()
export class CspScheduleUnitUpdateToOneWithWhereWithoutMonthsInput {

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    where?: CspScheduleUnitWhereInput;

    @Field(() => CspScheduleUnitUpdateWithoutMonthsInput, {nullable:false})
    @Type(() => CspScheduleUnitUpdateWithoutMonthsInput)
    data!: CspScheduleUnitUpdateWithoutMonthsInput;
}
