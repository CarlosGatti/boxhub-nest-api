import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitCreateWithoutOperationsFacilityInput } from './csp-schedule-unit-create-without-operations-facility.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateOrConnectWithoutOperationsFacilityInput } from './csp-schedule-unit-create-or-connect-without-operations-facility.input';
import { CspScheduleUnitUpsertWithoutOperationsFacilityInput } from './csp-schedule-unit-upsert-without-operations-facility.input';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';
import { CspScheduleUnitUpdateToOneWithWhereWithoutOperationsFacilityInput } from './csp-schedule-unit-update-to-one-with-where-without-operations-facility.input';

@InputType()
export class CspScheduleUnitUpdateOneWithoutOperationsFacilityNestedInput {

    @Field(() => CspScheduleUnitCreateWithoutOperationsFacilityInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateWithoutOperationsFacilityInput)
    create?: CspScheduleUnitCreateWithoutOperationsFacilityInput;

    @Field(() => CspScheduleUnitCreateOrConnectWithoutOperationsFacilityInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateOrConnectWithoutOperationsFacilityInput)
    connectOrCreate?: CspScheduleUnitCreateOrConnectWithoutOperationsFacilityInput;

    @Field(() => CspScheduleUnitUpsertWithoutOperationsFacilityInput, {nullable:true})
    @Type(() => CspScheduleUnitUpsertWithoutOperationsFacilityInput)
    upsert?: CspScheduleUnitUpsertWithoutOperationsFacilityInput;

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    disconnect?: CspScheduleUnitWhereInput;

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    delete?: CspScheduleUnitWhereInput;

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;

    @Field(() => CspScheduleUnitUpdateToOneWithWhereWithoutOperationsFacilityInput, {nullable:true})
    @Type(() => CspScheduleUnitUpdateToOneWithWhereWithoutOperationsFacilityInput)
    update?: CspScheduleUnitUpdateToOneWithWhereWithoutOperationsFacilityInput;
}
