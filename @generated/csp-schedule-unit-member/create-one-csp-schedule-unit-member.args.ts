import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleUnitMemberCreateInput } from './csp-schedule-unit-member-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspScheduleUnitMemberArgs {

    @Field(() => CspScheduleUnitMemberCreateInput, {nullable:false})
    @Type(() => CspScheduleUnitMemberCreateInput)
    data!: CspScheduleUnitMemberCreateInput;
}
