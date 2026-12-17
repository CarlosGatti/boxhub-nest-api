import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspSchedulePostCreateWithoutUnitInput } from './csp-schedule-post-create-without-unit.input';
import { Type } from 'class-transformer';
import { CspSchedulePostCreateOrConnectWithoutUnitInput } from './csp-schedule-post-create-or-connect-without-unit.input';
import { CspSchedulePostUpsertWithWhereUniqueWithoutUnitInput } from './csp-schedule-post-upsert-with-where-unique-without-unit.input';
import { CspSchedulePostCreateManyUnitInputEnvelope } from './csp-schedule-post-create-many-unit-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspSchedulePostWhereUniqueInput } from './csp-schedule-post-where-unique.input';
import { CspSchedulePostUpdateWithWhereUniqueWithoutUnitInput } from './csp-schedule-post-update-with-where-unique-without-unit.input';
import { CspSchedulePostUpdateManyWithWhereWithoutUnitInput } from './csp-schedule-post-update-many-with-where-without-unit.input';
import { CspSchedulePostScalarWhereInput } from './csp-schedule-post-scalar-where.input';

@InputType()
export class CspSchedulePostUncheckedUpdateManyWithoutUnitNestedInput {

    @Field(() => [CspSchedulePostCreateWithoutUnitInput], {nullable:true})
    @Type(() => CspSchedulePostCreateWithoutUnitInput)
    create?: Array<CspSchedulePostCreateWithoutUnitInput>;

    @Field(() => [CspSchedulePostCreateOrConnectWithoutUnitInput], {nullable:true})
    @Type(() => CspSchedulePostCreateOrConnectWithoutUnitInput)
    connectOrCreate?: Array<CspSchedulePostCreateOrConnectWithoutUnitInput>;

    @Field(() => [CspSchedulePostUpsertWithWhereUniqueWithoutUnitInput], {nullable:true})
    @Type(() => CspSchedulePostUpsertWithWhereUniqueWithoutUnitInput)
    upsert?: Array<CspSchedulePostUpsertWithWhereUniqueWithoutUnitInput>;

    @Field(() => CspSchedulePostCreateManyUnitInputEnvelope, {nullable:true})
    @Type(() => CspSchedulePostCreateManyUnitInputEnvelope)
    createMany?: CspSchedulePostCreateManyUnitInputEnvelope;

    @Field(() => [CspSchedulePostWhereUniqueInput], {nullable:true})
    @Type(() => CspSchedulePostWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspSchedulePostWhereUniqueInput, 'id' | 'unitId_code'>>;

    @Field(() => [CspSchedulePostWhereUniqueInput], {nullable:true})
    @Type(() => CspSchedulePostWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspSchedulePostWhereUniqueInput, 'id' | 'unitId_code'>>;

    @Field(() => [CspSchedulePostWhereUniqueInput], {nullable:true})
    @Type(() => CspSchedulePostWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspSchedulePostWhereUniqueInput, 'id' | 'unitId_code'>>;

    @Field(() => [CspSchedulePostWhereUniqueInput], {nullable:true})
    @Type(() => CspSchedulePostWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspSchedulePostWhereUniqueInput, 'id' | 'unitId_code'>>;

    @Field(() => [CspSchedulePostUpdateWithWhereUniqueWithoutUnitInput], {nullable:true})
    @Type(() => CspSchedulePostUpdateWithWhereUniqueWithoutUnitInput)
    update?: Array<CspSchedulePostUpdateWithWhereUniqueWithoutUnitInput>;

    @Field(() => [CspSchedulePostUpdateManyWithWhereWithoutUnitInput], {nullable:true})
    @Type(() => CspSchedulePostUpdateManyWithWhereWithoutUnitInput)
    updateMany?: Array<CspSchedulePostUpdateManyWithWhereWithoutUnitInput>;

    @Field(() => [CspSchedulePostScalarWhereInput], {nullable:true})
    @Type(() => CspSchedulePostScalarWhereInput)
    deleteMany?: Array<CspSchedulePostScalarWhereInput>;
}
