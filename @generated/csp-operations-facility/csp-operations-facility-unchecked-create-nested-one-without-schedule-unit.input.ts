import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityCreateWithoutScheduleUnitInput } from './csp-operations-facility-create-without-schedule-unit.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateOrConnectWithoutScheduleUnitInput } from './csp-operations-facility-create-or-connect-without-schedule-unit.input';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';

@InputType()
export class CspOperationsFacilityUncheckedCreateNestedOneWithoutScheduleUnitInput {

    @Field(() => CspOperationsFacilityCreateWithoutScheduleUnitInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateWithoutScheduleUnitInput)
    create?: CspOperationsFacilityCreateWithoutScheduleUnitInput;

    @Field(() => CspOperationsFacilityCreateOrConnectWithoutScheduleUnitInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateOrConnectWithoutScheduleUnitInput)
    connectOrCreate?: CspOperationsFacilityCreateOrConnectWithoutScheduleUnitInput;

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    connect?: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;
}
