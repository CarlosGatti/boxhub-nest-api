import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRotationCreateWithoutUnitInput } from './csp-schedule-rotation-create-without-unit.input';
import { Type } from 'class-transformer';
import { CspScheduleRotationCreateOrConnectWithoutUnitInput } from './csp-schedule-rotation-create-or-connect-without-unit.input';
import { CspScheduleRotationUpsertWithWhereUniqueWithoutUnitInput } from './csp-schedule-rotation-upsert-with-where-unique-without-unit.input';
import { CspScheduleRotationCreateManyUnitInputEnvelope } from './csp-schedule-rotation-create-many-unit-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleRotationWhereUniqueInput } from './csp-schedule-rotation-where-unique.input';
import { CspScheduleRotationUpdateWithWhereUniqueWithoutUnitInput } from './csp-schedule-rotation-update-with-where-unique-without-unit.input';
import { CspScheduleRotationUpdateManyWithWhereWithoutUnitInput } from './csp-schedule-rotation-update-many-with-where-without-unit.input';
import { CspScheduleRotationScalarWhereInput } from './csp-schedule-rotation-scalar-where.input';

@InputType()
export class CspScheduleRotationUncheckedUpdateManyWithoutUnitNestedInput {

    @Field(() => [CspScheduleRotationCreateWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleRotationCreateWithoutUnitInput)
    create?: Array<CspScheduleRotationCreateWithoutUnitInput>;

    @Field(() => [CspScheduleRotationCreateOrConnectWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleRotationCreateOrConnectWithoutUnitInput)
    connectOrCreate?: Array<CspScheduleRotationCreateOrConnectWithoutUnitInput>;

    @Field(() => [CspScheduleRotationUpsertWithWhereUniqueWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleRotationUpsertWithWhereUniqueWithoutUnitInput)
    upsert?: Array<CspScheduleRotationUpsertWithWhereUniqueWithoutUnitInput>;

    @Field(() => CspScheduleRotationCreateManyUnitInputEnvelope, {nullable:true})
    @Type(() => CspScheduleRotationCreateManyUnitInputEnvelope)
    createMany?: CspScheduleRotationCreateManyUnitInputEnvelope;

    @Field(() => [CspScheduleRotationWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleRotationWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspScheduleRotationWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleRotationWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleRotationWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspScheduleRotationWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleRotationWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleRotationWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspScheduleRotationWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleRotationWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleRotationWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleRotationWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleRotationUpdateWithWhereUniqueWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleRotationUpdateWithWhereUniqueWithoutUnitInput)
    update?: Array<CspScheduleRotationUpdateWithWhereUniqueWithoutUnitInput>;

    @Field(() => [CspScheduleRotationUpdateManyWithWhereWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleRotationUpdateManyWithWhereWithoutUnitInput)
    updateMany?: Array<CspScheduleRotationUpdateManyWithWhereWithoutUnitInput>;

    @Field(() => [CspScheduleRotationScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleRotationScalarWhereInput)
    deleteMany?: Array<CspScheduleRotationScalarWhereInput>;
}
