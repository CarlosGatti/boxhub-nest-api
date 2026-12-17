import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleTeamCreateWithoutUnitInput } from './csp-schedule-team-create-without-unit.input';
import { Type } from 'class-transformer';
import { CspScheduleTeamCreateOrConnectWithoutUnitInput } from './csp-schedule-team-create-or-connect-without-unit.input';
import { CspScheduleTeamCreateManyUnitInputEnvelope } from './csp-schedule-team-create-many-unit-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleTeamWhereUniqueInput } from './csp-schedule-team-where-unique.input';

@InputType()
export class CspScheduleTeamUncheckedCreateNestedManyWithoutUnitInput {

    @Field(() => [CspScheduleTeamCreateWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleTeamCreateWithoutUnitInput)
    create?: Array<CspScheduleTeamCreateWithoutUnitInput>;

    @Field(() => [CspScheduleTeamCreateOrConnectWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleTeamCreateOrConnectWithoutUnitInput)
    connectOrCreate?: Array<CspScheduleTeamCreateOrConnectWithoutUnitInput>;

    @Field(() => CspScheduleTeamCreateManyUnitInputEnvelope, {nullable:true})
    @Type(() => CspScheduleTeamCreateManyUnitInputEnvelope)
    createMany?: CspScheduleTeamCreateManyUnitInputEnvelope;

    @Field(() => [CspScheduleTeamWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleTeamWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleTeamWhereUniqueInput, 'id' | 'unitId_code'>>;
}
