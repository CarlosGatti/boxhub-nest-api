import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleTeamWhereInput } from './csp-schedule-team-where.input';

@InputType()
export class CspScheduleTeamListRelationFilter {

    @Field(() => CspScheduleTeamWhereInput, {nullable:true})
    every?: CspScheduleTeamWhereInput;

    @Field(() => CspScheduleTeamWhereInput, {nullable:true})
    some?: CspScheduleTeamWhereInput;

    @Field(() => CspScheduleTeamWhereInput, {nullable:true})
    none?: CspScheduleTeamWhereInput;
}
