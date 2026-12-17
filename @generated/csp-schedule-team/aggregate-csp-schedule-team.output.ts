import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspScheduleTeamCountAggregate } from './csp-schedule-team-count-aggregate.output';
import { CspScheduleTeamAvgAggregate } from './csp-schedule-team-avg-aggregate.output';
import { CspScheduleTeamSumAggregate } from './csp-schedule-team-sum-aggregate.output';
import { CspScheduleTeamMinAggregate } from './csp-schedule-team-min-aggregate.output';
import { CspScheduleTeamMaxAggregate } from './csp-schedule-team-max-aggregate.output';

@ObjectType()
export class AggregateCspScheduleTeam {

    @Field(() => CspScheduleTeamCountAggregate, {nullable:true})
    _count?: CspScheduleTeamCountAggregate;

    @Field(() => CspScheduleTeamAvgAggregate, {nullable:true})
    _avg?: CspScheduleTeamAvgAggregate;

    @Field(() => CspScheduleTeamSumAggregate, {nullable:true})
    _sum?: CspScheduleTeamSumAggregate;

    @Field(() => CspScheduleTeamMinAggregate, {nullable:true})
    _min?: CspScheduleTeamMinAggregate;

    @Field(() => CspScheduleTeamMaxAggregate, {nullable:true})
    _max?: CspScheduleTeamMaxAggregate;
}
