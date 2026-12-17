import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleMonthCreateManyUnitInput } from './csp-schedule-month-create-many-unit.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleMonthCreateManyUnitInputEnvelope {

    @Field(() => [CspScheduleMonthCreateManyUnitInput], {nullable:false})
    @Type(() => CspScheduleMonthCreateManyUnitInput)
    data!: Array<CspScheduleMonthCreateManyUnitInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
