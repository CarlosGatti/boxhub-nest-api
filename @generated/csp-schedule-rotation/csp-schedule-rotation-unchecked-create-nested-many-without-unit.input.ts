import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRotationCreateWithoutUnitInput } from './csp-schedule-rotation-create-without-unit.input';
import { Type } from 'class-transformer';
import { CspScheduleRotationCreateOrConnectWithoutUnitInput } from './csp-schedule-rotation-create-or-connect-without-unit.input';
import { CspScheduleRotationCreateManyUnitInputEnvelope } from './csp-schedule-rotation-create-many-unit-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleRotationWhereUniqueInput } from './csp-schedule-rotation-where-unique.input';

@InputType()
export class CspScheduleRotationUncheckedCreateNestedManyWithoutUnitInput {

    @Field(() => [CspScheduleRotationCreateWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleRotationCreateWithoutUnitInput)
    create?: Array<CspScheduleRotationCreateWithoutUnitInput>;

    @Field(() => [CspScheduleRotationCreateOrConnectWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleRotationCreateOrConnectWithoutUnitInput)
    connectOrCreate?: Array<CspScheduleRotationCreateOrConnectWithoutUnitInput>;

    @Field(() => CspScheduleRotationCreateManyUnitInputEnvelope, {nullable:true})
    @Type(() => CspScheduleRotationCreateManyUnitInputEnvelope)
    createMany?: CspScheduleRotationCreateManyUnitInputEnvelope;

    @Field(() => [CspScheduleRotationWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleRotationWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleRotationWhereUniqueInput, 'id'>>;
}
