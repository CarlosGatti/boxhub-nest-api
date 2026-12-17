import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserWhereInput } from './user-where.input';
import { Type } from 'class-transformer';
import { UserUpdateWithoutCspScheduleRevisionsAuthoredInput } from './user-update-without-csp-schedule-revisions-authored.input';

@InputType()
export class UserUpdateToOneWithWhereWithoutCspScheduleRevisionsAuthoredInput {

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;

    @Field(() => UserUpdateWithoutCspScheduleRevisionsAuthoredInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspScheduleRevisionsAuthoredInput)
    data!: UserUpdateWithoutCspScheduleRevisionsAuthoredInput;
}
