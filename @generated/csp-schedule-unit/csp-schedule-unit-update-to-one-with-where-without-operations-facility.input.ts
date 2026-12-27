import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitUpdateWithoutOperationsFacilityInput } from './csp-schedule-unit-update-without-operations-facility.input';

@InputType()
export class CspScheduleUnitUpdateToOneWithWhereWithoutOperationsFacilityInput {

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    where?: CspScheduleUnitWhereInput;

    @Field(() => CspScheduleUnitUpdateWithoutOperationsFacilityInput, {nullable:false})
    @Type(() => CspScheduleUnitUpdateWithoutOperationsFacilityInput)
    data!: CspScheduleUnitUpdateWithoutOperationsFacilityInput;
}
