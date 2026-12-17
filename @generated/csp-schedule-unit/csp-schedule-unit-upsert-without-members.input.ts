import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitUpdateWithoutMembersInput } from './csp-schedule-unit-update-without-members.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateWithoutMembersInput } from './csp-schedule-unit-create-without-members.input';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';

@InputType()
export class CspScheduleUnitUpsertWithoutMembersInput {

    @Field(() => CspScheduleUnitUpdateWithoutMembersInput, {nullable:false})
    @Type(() => CspScheduleUnitUpdateWithoutMembersInput)
    update!: CspScheduleUnitUpdateWithoutMembersInput;

    @Field(() => CspScheduleUnitCreateWithoutMembersInput, {nullable:false})
    @Type(() => CspScheduleUnitCreateWithoutMembersInput)
    create!: CspScheduleUnitCreateWithoutMembersInput;

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    where?: CspScheduleUnitWhereInput;
}
