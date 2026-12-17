import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitUpdateWithoutMembersInput } from './csp-schedule-unit-update-without-members.input';

@InputType()
export class CspScheduleUnitUpdateToOneWithWhereWithoutMembersInput {

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    where?: CspScheduleUnitWhereInput;

    @Field(() => CspScheduleUnitUpdateWithoutMembersInput, {nullable:false})
    @Type(() => CspScheduleUnitUpdateWithoutMembersInput)
    data!: CspScheduleUnitUpdateWithoutMembersInput;
}
