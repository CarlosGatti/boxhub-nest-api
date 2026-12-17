import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleTeamWhereInput } from './csp-schedule-team-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspScheduleTeamArgs {

    @Field(() => CspScheduleTeamWhereInput, {nullable:true})
    @Type(() => CspScheduleTeamWhereInput)
    where?: CspScheduleTeamWhereInput;
}
