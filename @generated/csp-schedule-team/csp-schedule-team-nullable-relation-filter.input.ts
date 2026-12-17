import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleTeamWhereInput } from './csp-schedule-team-where.input';

@InputType()
export class CspScheduleTeamNullableRelationFilter {

    @Field(() => CspScheduleTeamWhereInput, {nullable:true})
    is?: CspScheduleTeamWhereInput;

    @Field(() => CspScheduleTeamWhereInput, {nullable:true})
    isNot?: CspScheduleTeamWhereInput;
}
