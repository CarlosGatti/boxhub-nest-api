import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleTeamScalarWhereInput } from './csp-schedule-team-scalar-where.input';
import { Type } from 'class-transformer';
import { CspScheduleTeamUpdateManyMutationInput } from './csp-schedule-team-update-many-mutation.input';

@InputType()
export class CspScheduleTeamUpdateManyWithWhereWithoutUnitInput {

    @Field(() => CspScheduleTeamScalarWhereInput, {nullable:false})
    @Type(() => CspScheduleTeamScalarWhereInput)
    where!: CspScheduleTeamScalarWhereInput;

    @Field(() => CspScheduleTeamUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleTeamUpdateManyMutationInput)
    data!: CspScheduleTeamUpdateManyMutationInput;
}
