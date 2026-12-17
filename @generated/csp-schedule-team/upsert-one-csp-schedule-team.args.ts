import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleTeamWhereUniqueInput } from './csp-schedule-team-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleTeamCreateInput } from './csp-schedule-team-create.input';
import { CspScheduleTeamUpdateInput } from './csp-schedule-team-update.input';

@ArgsType()
export class UpsertOneCspScheduleTeamArgs {

    @Field(() => CspScheduleTeamWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleTeamWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleTeamWhereUniqueInput, 'id' | 'unitId_code'>;

    @Field(() => CspScheduleTeamCreateInput, {nullable:false})
    @Type(() => CspScheduleTeamCreateInput)
    create!: CspScheduleTeamCreateInput;

    @Field(() => CspScheduleTeamUpdateInput, {nullable:false})
    @Type(() => CspScheduleTeamUpdateInput)
    update!: CspScheduleTeamUpdateInput;
}
