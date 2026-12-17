import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleTeamWhereUniqueInput } from './csp-schedule-team-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleTeamCreateWithoutUnitInput } from './csp-schedule-team-create-without-unit.input';

@InputType()
export class CspScheduleTeamCreateOrConnectWithoutUnitInput {

    @Field(() => CspScheduleTeamWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleTeamWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleTeamWhereUniqueInput, 'id' | 'unitId_code'>;

    @Field(() => CspScheduleTeamCreateWithoutUnitInput, {nullable:false})
    @Type(() => CspScheduleTeamCreateWithoutUnitInput)
    create!: CspScheduleTeamCreateWithoutUnitInput;
}
