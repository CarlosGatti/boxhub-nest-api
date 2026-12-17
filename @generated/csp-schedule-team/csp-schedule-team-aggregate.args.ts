import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleTeamWhereInput } from './csp-schedule-team-where.input';
import { Type } from 'class-transformer';
import { CspScheduleTeamOrderByWithRelationInput } from './csp-schedule-team-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspScheduleTeamWhereUniqueInput } from './csp-schedule-team-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleTeamCountAggregateInput } from './csp-schedule-team-count-aggregate.input';
import { CspScheduleTeamAvgAggregateInput } from './csp-schedule-team-avg-aggregate.input';
import { CspScheduleTeamSumAggregateInput } from './csp-schedule-team-sum-aggregate.input';
import { CspScheduleTeamMinAggregateInput } from './csp-schedule-team-min-aggregate.input';
import { CspScheduleTeamMaxAggregateInput } from './csp-schedule-team-max-aggregate.input';

@ArgsType()
export class CspScheduleTeamAggregateArgs {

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

    @Field(() => CspScheduleTeamCountAggregateInput, {nullable:true})
    _count?: CspScheduleTeamCountAggregateInput;

    @Field(() => CspScheduleTeamAvgAggregateInput, {nullable:true})
    _avg?: CspScheduleTeamAvgAggregateInput;

    @Field(() => CspScheduleTeamSumAggregateInput, {nullable:true})
    _sum?: CspScheduleTeamSumAggregateInput;

    @Field(() => CspScheduleTeamMinAggregateInput, {nullable:true})
    _min?: CspScheduleTeamMinAggregateInput;

    @Field(() => CspScheduleTeamMaxAggregateInput, {nullable:true})
    _max?: CspScheduleTeamMaxAggregateInput;
}
