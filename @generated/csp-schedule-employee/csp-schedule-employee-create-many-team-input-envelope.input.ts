import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleEmployeeCreateManyTeamInput } from './csp-schedule-employee-create-many-team.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleEmployeeCreateManyTeamInputEnvelope {

    @Field(() => [CspScheduleEmployeeCreateManyTeamInput], {nullable:false})
    @Type(() => CspScheduleEmployeeCreateManyTeamInput)
    data!: Array<CspScheduleEmployeeCreateManyTeamInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
