import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutScheduleUnitInput } from './csp-operations-facility-create-without-schedule-unit.input';

@InputType()
export class CspOperationsFacilityCreateOrConnectWithoutScheduleUnitInput {

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:false})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    where!: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityCreateWithoutScheduleUnitInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutScheduleUnitInput)
    create!: CspOperationsFacilityCreateWithoutScheduleUnitInput;
}
