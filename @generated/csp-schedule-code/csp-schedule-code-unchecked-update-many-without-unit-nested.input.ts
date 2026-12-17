import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleCodeCreateWithoutUnitInput } from './csp-schedule-code-create-without-unit.input';
import { Type } from 'class-transformer';
import { CspScheduleCodeCreateOrConnectWithoutUnitInput } from './csp-schedule-code-create-or-connect-without-unit.input';
import { CspScheduleCodeUpsertWithWhereUniqueWithoutUnitInput } from './csp-schedule-code-upsert-with-where-unique-without-unit.input';
import { CspScheduleCodeCreateManyUnitInputEnvelope } from './csp-schedule-code-create-many-unit-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleCodeWhereUniqueInput } from './csp-schedule-code-where-unique.input';
import { CspScheduleCodeUpdateWithWhereUniqueWithoutUnitInput } from './csp-schedule-code-update-with-where-unique-without-unit.input';
import { CspScheduleCodeUpdateManyWithWhereWithoutUnitInput } from './csp-schedule-code-update-many-with-where-without-unit.input';
import { CspScheduleCodeScalarWhereInput } from './csp-schedule-code-scalar-where.input';

@InputType()
export class CspScheduleCodeUncheckedUpdateManyWithoutUnitNestedInput {

    @Field(() => [CspScheduleCodeCreateWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleCodeCreateWithoutUnitInput)
    create?: Array<CspScheduleCodeCreateWithoutUnitInput>;

    @Field(() => [CspScheduleCodeCreateOrConnectWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleCodeCreateOrConnectWithoutUnitInput)
    connectOrCreate?: Array<CspScheduleCodeCreateOrConnectWithoutUnitInput>;

    @Field(() => [CspScheduleCodeUpsertWithWhereUniqueWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleCodeUpsertWithWhereUniqueWithoutUnitInput)
    upsert?: Array<CspScheduleCodeUpsertWithWhereUniqueWithoutUnitInput>;

    @Field(() => CspScheduleCodeCreateManyUnitInputEnvelope, {nullable:true})
    @Type(() => CspScheduleCodeCreateManyUnitInputEnvelope)
    createMany?: CspScheduleCodeCreateManyUnitInputEnvelope;

    @Field(() => [CspScheduleCodeWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleCodeWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspScheduleCodeWhereUniqueInput, 'id' | 'unitId_code'>>;

    @Field(() => [CspScheduleCodeWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleCodeWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspScheduleCodeWhereUniqueInput, 'id' | 'unitId_code'>>;

    @Field(() => [CspScheduleCodeWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleCodeWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspScheduleCodeWhereUniqueInput, 'id' | 'unitId_code'>>;

    @Field(() => [CspScheduleCodeWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleCodeWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleCodeWhereUniqueInput, 'id' | 'unitId_code'>>;

    @Field(() => [CspScheduleCodeUpdateWithWhereUniqueWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleCodeUpdateWithWhereUniqueWithoutUnitInput)
    update?: Array<CspScheduleCodeUpdateWithWhereUniqueWithoutUnitInput>;

    @Field(() => [CspScheduleCodeUpdateManyWithWhereWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleCodeUpdateManyWithWhereWithoutUnitInput)
    updateMany?: Array<CspScheduleCodeUpdateManyWithWhereWithoutUnitInput>;

    @Field(() => [CspScheduleCodeScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleCodeScalarWhereInput)
    deleteMany?: Array<CspScheduleCodeScalarWhereInput>;
}
