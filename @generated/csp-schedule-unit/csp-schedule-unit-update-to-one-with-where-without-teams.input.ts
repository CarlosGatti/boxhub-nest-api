import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitUpdateWithoutTeamsInput } from './csp-schedule-unit-update-without-teams.input';

@InputType()
export class CspScheduleUnitUpdateToOneWithWhereWithoutTeamsInput {

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    where?: CspScheduleUnitWhereInput;

    @Field(() => CspScheduleUnitUpdateWithoutTeamsInput, {nullable:false})
    @Type(() => CspScheduleUnitUpdateWithoutTeamsInput)
    data!: CspScheduleUnitUpdateWithoutTeamsInput;
}
