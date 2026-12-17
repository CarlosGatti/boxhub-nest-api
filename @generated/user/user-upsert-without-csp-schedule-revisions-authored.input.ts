import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserUpdateWithoutCspScheduleRevisionsAuthoredInput } from './user-update-without-csp-schedule-revisions-authored.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspScheduleRevisionsAuthoredInput } from './user-create-without-csp-schedule-revisions-authored.input';
import { UserWhereInput } from './user-where.input';

@InputType()
export class UserUpsertWithoutCspScheduleRevisionsAuthoredInput {

    @Field(() => UserUpdateWithoutCspScheduleRevisionsAuthoredInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspScheduleRevisionsAuthoredInput)
    update!: UserUpdateWithoutCspScheduleRevisionsAuthoredInput;

    @Field(() => UserCreateWithoutCspScheduleRevisionsAuthoredInput, {nullable:false})
    @Type(() => UserCreateWithoutCspScheduleRevisionsAuthoredInput)
    create!: UserCreateWithoutCspScheduleRevisionsAuthoredInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;
}
