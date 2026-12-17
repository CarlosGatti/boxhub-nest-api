import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspScheduleRevisionsAuthoredInput } from './user-create-without-csp-schedule-revisions-authored.input';

@InputType()
export class UserCreateOrConnectWithoutCspScheduleRevisionsAuthoredInput {

    @Field(() => UserWhereUniqueInput, {nullable:false})
    @Type(() => UserWhereUniqueInput)
    where!: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserCreateWithoutCspScheduleRevisionsAuthoredInput, {nullable:false})
    @Type(() => UserCreateWithoutCspScheduleRevisionsAuthoredInput)
    create!: UserCreateWithoutCspScheduleRevisionsAuthoredInput;
}
