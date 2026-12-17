import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleTeamUpdateManyMutationInput } from './csp-schedule-team-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspScheduleTeamWhereInput } from './csp-schedule-team-where.input';

@ArgsType()
export class UpdateManyCspScheduleTeamArgs {

    @Field(() => CspScheduleTeamUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleTeamUpdateManyMutationInput)
    data!: CspScheduleTeamUpdateManyMutationInput;

    @Field(() => CspScheduleTeamWhereInput, {nullable:true})
    @Type(() => CspScheduleTeamWhereInput)
    where?: CspScheduleTeamWhereInput;
}
