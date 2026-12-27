import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateWithoutOperationsFacilityInput } from './csp-schedule-unit-create-without-operations-facility.input';

@InputType()
export class CspScheduleUnitCreateOrConnectWithoutOperationsFacilityInput {

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;

    @Field(() => CspScheduleUnitCreateWithoutOperationsFacilityInput, {nullable:false})
    @Type(() => CspScheduleUnitCreateWithoutOperationsFacilityInput)
    create!: CspScheduleUnitCreateWithoutOperationsFacilityInput;
}
