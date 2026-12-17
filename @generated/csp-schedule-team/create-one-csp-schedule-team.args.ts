import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleTeamCreateInput } from './csp-schedule-team-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspScheduleTeamArgs {

    @Field(() => CspScheduleTeamCreateInput, {nullable:false})
    @Type(() => CspScheduleTeamCreateInput)
    data!: CspScheduleTeamCreateInput;
}
