import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityUpdateWithoutScheduleUnitInput } from './csp-operations-facility-update-without-schedule-unit.input';

@InputType()
export class CspOperationsFacilityUpdateToOneWithWhereWithoutScheduleUnitInput {

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;

    @Field(() => CspOperationsFacilityUpdateWithoutScheduleUnitInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateWithoutScheduleUnitInput)
    data!: CspOperationsFacilityUpdateWithoutScheduleUnitInput;
}
