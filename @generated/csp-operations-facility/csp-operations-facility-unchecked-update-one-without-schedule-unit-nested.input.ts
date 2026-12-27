import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityCreateWithoutScheduleUnitInput } from './csp-operations-facility-create-without-schedule-unit.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateOrConnectWithoutScheduleUnitInput } from './csp-operations-facility-create-or-connect-without-schedule-unit.input';
import { CspOperationsFacilityUpsertWithoutScheduleUnitInput } from './csp-operations-facility-upsert-without-schedule-unit.input';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { CspOperationsFacilityUpdateToOneWithWhereWithoutScheduleUnitInput } from './csp-operations-facility-update-to-one-with-where-without-schedule-unit.input';

@InputType()
export class CspOperationsFacilityUncheckedUpdateOneWithoutScheduleUnitNestedInput {

    @Field(() => CspOperationsFacilityCreateWithoutScheduleUnitInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateWithoutScheduleUnitInput)
    create?: CspOperationsFacilityCreateWithoutScheduleUnitInput;

    @Field(() => CspOperationsFacilityCreateOrConnectWithoutScheduleUnitInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateOrConnectWithoutScheduleUnitInput)
    connectOrCreate?: CspOperationsFacilityCreateOrConnectWithoutScheduleUnitInput;

    @Field(() => CspOperationsFacilityUpsertWithoutScheduleUnitInput, {nullable:true})
    @Type(() => CspOperationsFacilityUpsertWithoutScheduleUnitInput)
    upsert?: CspOperationsFacilityUpsertWithoutScheduleUnitInput;

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    disconnect?: CspOperationsFacilityWhereInput;

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    delete?: CspOperationsFacilityWhereInput;

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    connect?: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityUpdateToOneWithWhereWithoutScheduleUnitInput, {nullable:true})
    @Type(() => CspOperationsFacilityUpdateToOneWithWhereWithoutScheduleUnitInput)
    update?: CspOperationsFacilityUpdateToOneWithWhereWithoutScheduleUnitInput;
}
