import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitUpdateWithoutOperationsFacilityInput } from './csp-schedule-unit-update-without-operations-facility.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateWithoutOperationsFacilityInput } from './csp-schedule-unit-create-without-operations-facility.input';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';

@InputType()
export class CspScheduleUnitUpsertWithoutOperationsFacilityInput {

    @Field(() => CspScheduleUnitUpdateWithoutOperationsFacilityInput, {nullable:false})
    @Type(() => CspScheduleUnitUpdateWithoutOperationsFacilityInput)
    update!: CspScheduleUnitUpdateWithoutOperationsFacilityInput;

    @Field(() => CspScheduleUnitCreateWithoutOperationsFacilityInput, {nullable:false})
    @Type(() => CspScheduleUnitCreateWithoutOperationsFacilityInput)
    create!: CspScheduleUnitCreateWithoutOperationsFacilityInput;

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    where?: CspScheduleUnitWhereInput;
}
