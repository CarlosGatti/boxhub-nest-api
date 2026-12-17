import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitUpdateWithoutScheduleCodesInput } from './csp-schedule-unit-update-without-schedule-codes.input';

@InputType()
export class CspScheduleUnitUpdateToOneWithWhereWithoutScheduleCodesInput {

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    where?: CspScheduleUnitWhereInput;

    @Field(() => CspScheduleUnitUpdateWithoutScheduleCodesInput, {nullable:false})
    @Type(() => CspScheduleUnitUpdateWithoutScheduleCodesInput)
    data!: CspScheduleUnitUpdateWithoutScheduleCodesInput;
}
