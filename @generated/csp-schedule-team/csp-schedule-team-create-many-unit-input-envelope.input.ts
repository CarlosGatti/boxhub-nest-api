import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleTeamCreateManyUnitInput } from './csp-schedule-team-create-many-unit.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleTeamCreateManyUnitInputEnvelope {

    @Field(() => [CspScheduleTeamCreateManyUnitInput], {nullable:false})
    @Type(() => CspScheduleTeamCreateManyUnitInput)
    data!: Array<CspScheduleTeamCreateManyUnitInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
