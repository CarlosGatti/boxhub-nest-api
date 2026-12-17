import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitUpdateWithoutTeamsInput } from './csp-schedule-unit-update-without-teams.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateWithoutTeamsInput } from './csp-schedule-unit-create-without-teams.input';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';

@InputType()
export class CspScheduleUnitUpsertWithoutTeamsInput {

    @Field(() => CspScheduleUnitUpdateWithoutTeamsInput, {nullable:false})
    @Type(() => CspScheduleUnitUpdateWithoutTeamsInput)
    update!: CspScheduleUnitUpdateWithoutTeamsInput;

    @Field(() => CspScheduleUnitCreateWithoutTeamsInput, {nullable:false})
    @Type(() => CspScheduleUnitCreateWithoutTeamsInput)
    create!: CspScheduleUnitCreateWithoutTeamsInput;

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    where?: CspScheduleUnitWhereInput;
}
