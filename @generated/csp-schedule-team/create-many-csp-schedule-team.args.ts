import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleTeamCreateManyInput } from './csp-schedule-team-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspScheduleTeamArgs {

    @Field(() => [CspScheduleTeamCreateManyInput], {nullable:false})
    @Type(() => CspScheduleTeamCreateManyInput)
    data!: Array<CspScheduleTeamCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
