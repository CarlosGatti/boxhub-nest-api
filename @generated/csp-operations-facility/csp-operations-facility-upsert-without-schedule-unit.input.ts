import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityUpdateWithoutScheduleUnitInput } from './csp-operations-facility-update-without-schedule-unit.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutScheduleUnitInput } from './csp-operations-facility-create-without-schedule-unit.input';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';

@InputType()
export class CspOperationsFacilityUpsertWithoutScheduleUnitInput {

    @Field(() => CspOperationsFacilityUpdateWithoutScheduleUnitInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateWithoutScheduleUnitInput)
    update!: CspOperationsFacilityUpdateWithoutScheduleUnitInput;

    @Field(() => CspOperationsFacilityCreateWithoutScheduleUnitInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutScheduleUnitInput)
    create!: CspOperationsFacilityCreateWithoutScheduleUnitInput;

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;
}
