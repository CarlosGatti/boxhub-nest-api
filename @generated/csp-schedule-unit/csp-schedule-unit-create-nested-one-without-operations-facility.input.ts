import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitCreateWithoutOperationsFacilityInput } from './csp-schedule-unit-create-without-operations-facility.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateOrConnectWithoutOperationsFacilityInput } from './csp-schedule-unit-create-or-connect-without-operations-facility.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';

@InputType()
export class CspScheduleUnitCreateNestedOneWithoutOperationsFacilityInput {

    @Field(() => CspScheduleUnitCreateWithoutOperationsFacilityInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateWithoutOperationsFacilityInput)
    create?: CspScheduleUnitCreateWithoutOperationsFacilityInput;

    @Field(() => CspScheduleUnitCreateOrConnectWithoutOperationsFacilityInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateOrConnectWithoutOperationsFacilityInput)
    connectOrCreate?: CspScheduleUnitCreateOrConnectWithoutOperationsFacilityInput;

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;
}
