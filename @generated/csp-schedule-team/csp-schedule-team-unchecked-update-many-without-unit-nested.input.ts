import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleTeamCreateWithoutUnitInput } from './csp-schedule-team-create-without-unit.input';
import { Type } from 'class-transformer';
import { CspScheduleTeamCreateOrConnectWithoutUnitInput } from './csp-schedule-team-create-or-connect-without-unit.input';
import { CspScheduleTeamUpsertWithWhereUniqueWithoutUnitInput } from './csp-schedule-team-upsert-with-where-unique-without-unit.input';
import { CspScheduleTeamCreateManyUnitInputEnvelope } from './csp-schedule-team-create-many-unit-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleTeamWhereUniqueInput } from './csp-schedule-team-where-unique.input';
import { CspScheduleTeamUpdateWithWhereUniqueWithoutUnitInput } from './csp-schedule-team-update-with-where-unique-without-unit.input';
import { CspScheduleTeamUpdateManyWithWhereWithoutUnitInput } from './csp-schedule-team-update-many-with-where-without-unit.input';
import { CspScheduleTeamScalarWhereInput } from './csp-schedule-team-scalar-where.input';

@InputType()
export class CspScheduleTeamUncheckedUpdateManyWithoutUnitNestedInput {

    @Field(() => [CspScheduleTeamCreateWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleTeamCreateWithoutUnitInput)
    create?: Array<CspScheduleTeamCreateWithoutUnitInput>;

    @Field(() => [CspScheduleTeamCreateOrConnectWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleTeamCreateOrConnectWithoutUnitInput)
    connectOrCreate?: Array<CspScheduleTeamCreateOrConnectWithoutUnitInput>;

    @Field(() => [CspScheduleTeamUpsertWithWhereUniqueWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleTeamUpsertWithWhereUniqueWithoutUnitInput)
    upsert?: Array<CspScheduleTeamUpsertWithWhereUniqueWithoutUnitInput>;

    @Field(() => CspScheduleTeamCreateManyUnitInputEnvelope, {nullable:true})
    @Type(() => CspScheduleTeamCreateManyUnitInputEnvelope)
    createMany?: CspScheduleTeamCreateManyUnitInputEnvelope;

    @Field(() => [CspScheduleTeamWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleTeamWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspScheduleTeamWhereUniqueInput, 'id' | 'unitId_code'>>;

    @Field(() => [CspScheduleTeamWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleTeamWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspScheduleTeamWhereUniqueInput, 'id' | 'unitId_code'>>;

    @Field(() => [CspScheduleTeamWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleTeamWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspScheduleTeamWhereUniqueInput, 'id' | 'unitId_code'>>;

    @Field(() => [CspScheduleTeamWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleTeamWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleTeamWhereUniqueInput, 'id' | 'unitId_code'>>;

    @Field(() => [CspScheduleTeamUpdateWithWhereUniqueWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleTeamUpdateWithWhereUniqueWithoutUnitInput)
    update?: Array<CspScheduleTeamUpdateWithWhereUniqueWithoutUnitInput>;

    @Field(() => [CspScheduleTeamUpdateManyWithWhereWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleTeamUpdateManyWithWhereWithoutUnitInput)
    updateMany?: Array<CspScheduleTeamUpdateManyWithWhereWithoutUnitInput>;

    @Field(() => [CspScheduleTeamScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleTeamScalarWhereInput)
    deleteMany?: Array<CspScheduleTeamScalarWhereInput>;
}
