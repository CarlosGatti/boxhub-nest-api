import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitMemberCreateManyUserInput } from './csp-schedule-unit-member-create-many-user.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleUnitMemberCreateManyUserInputEnvelope {

    @Field(() => [CspScheduleUnitMemberCreateManyUserInput], {nullable:false})
    @Type(() => CspScheduleUnitMemberCreateManyUserInput)
    data!: Array<CspScheduleUnitMemberCreateManyUserInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
