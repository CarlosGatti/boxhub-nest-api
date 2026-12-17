import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutCspScheduleRevisionsAuthoredInput } from './user-create-without-csp-schedule-revisions-authored.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutCspScheduleRevisionsAuthoredInput } from './user-create-or-connect-without-csp-schedule-revisions-authored.input';
import { UserUpsertWithoutCspScheduleRevisionsAuthoredInput } from './user-upsert-without-csp-schedule-revisions-authored.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { UserUpdateToOneWithWhereWithoutCspScheduleRevisionsAuthoredInput } from './user-update-to-one-with-where-without-csp-schedule-revisions-authored.input';

@InputType()
export class UserUpdateOneRequiredWithoutCspScheduleRevisionsAuthoredNestedInput {

    @Field(() => UserCreateWithoutCspScheduleRevisionsAuthoredInput, {nullable:true})
    @Type(() => UserCreateWithoutCspScheduleRevisionsAuthoredInput)
    create?: UserCreateWithoutCspScheduleRevisionsAuthoredInput;

    @Field(() => UserCreateOrConnectWithoutCspScheduleRevisionsAuthoredInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutCspScheduleRevisionsAuthoredInput)
    connectOrCreate?: UserCreateOrConnectWithoutCspScheduleRevisionsAuthoredInput;

    @Field(() => UserUpsertWithoutCspScheduleRevisionsAuthoredInput, {nullable:true})
    @Type(() => UserUpsertWithoutCspScheduleRevisionsAuthoredInput)
    upsert?: UserUpsertWithoutCspScheduleRevisionsAuthoredInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserUpdateToOneWithWhereWithoutCspScheduleRevisionsAuthoredInput, {nullable:true})
    @Type(() => UserUpdateToOneWithWhereWithoutCspScheduleRevisionsAuthoredInput)
    update?: UserUpdateToOneWithWhereWithoutCspScheduleRevisionsAuthoredInput;
}
