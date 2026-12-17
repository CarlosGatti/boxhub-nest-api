import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleTeamWhereInput } from './csp-schedule-team-where.input';
import { Type } from 'class-transformer';
import { CspScheduleTeamOrderByWithRelationInput } from './csp-schedule-team-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspScheduleTeamWhereUniqueInput } from './csp-schedule-team-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleTeamScalarFieldEnum } from './csp-schedule-team-scalar-field.enum';

@ArgsType()
export class FindFirstCspScheduleTeamOrThrowArgs {

    @Field(() => CspScheduleTeamWhereInput, {nullable:true})
    @Type(() => CspScheduleTeamWhereInput)
    where?: CspScheduleTeamWhereInput;

    @Field(() => [CspScheduleTeamOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspScheduleTeamOrderByWithRelationInput>;

    @Field(() => CspScheduleTeamWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspScheduleTeamWhereUniqueInput, 'id' | 'unitId_code'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspScheduleTeamScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspScheduleTeamScalarFieldEnum>;
}
