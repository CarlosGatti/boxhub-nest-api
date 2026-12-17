import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleTeamUpdateInput } from './csp-schedule-team-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspScheduleTeamWhereUniqueInput } from './csp-schedule-team-where-unique.input';

@ArgsType()
export class UpdateOneCspScheduleTeamArgs {

    @Field(() => CspScheduleTeamUpdateInput, {nullable:false})
    @Type(() => CspScheduleTeamUpdateInput)
    data!: CspScheduleTeamUpdateInput;

    @Field(() => CspScheduleTeamWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleTeamWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleTeamWhereUniqueInput, 'id' | 'unitId_code'>;
}
