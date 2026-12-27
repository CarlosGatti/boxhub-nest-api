import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutCspPorterAssignmentEventsInput } from './user-create-without-csp-porter-assignment-events.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutCspPorterAssignmentEventsInput } from './user-create-or-connect-without-csp-porter-assignment-events.input';
import { UserUpsertWithoutCspPorterAssignmentEventsInput } from './user-upsert-without-csp-porter-assignment-events.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { UserUpdateToOneWithWhereWithoutCspPorterAssignmentEventsInput } from './user-update-to-one-with-where-without-csp-porter-assignment-events.input';

@InputType()
export class UserUpdateOneRequiredWithoutCspPorterAssignmentEventsNestedInput {

    @Field(() => UserCreateWithoutCspPorterAssignmentEventsInput, {nullable:true})
    @Type(() => UserCreateWithoutCspPorterAssignmentEventsInput)
    create?: UserCreateWithoutCspPorterAssignmentEventsInput;

    @Field(() => UserCreateOrConnectWithoutCspPorterAssignmentEventsInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutCspPorterAssignmentEventsInput)
    connectOrCreate?: UserCreateOrConnectWithoutCspPorterAssignmentEventsInput;

    @Field(() => UserUpsertWithoutCspPorterAssignmentEventsInput, {nullable:true})
    @Type(() => UserUpsertWithoutCspPorterAssignmentEventsInput)
    upsert?: UserUpsertWithoutCspPorterAssignmentEventsInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserUpdateToOneWithWhereWithoutCspPorterAssignmentEventsInput, {nullable:true})
    @Type(() => UserUpdateToOneWithWhereWithoutCspPorterAssignmentEventsInput)
    update?: UserUpdateToOneWithWhereWithoutCspPorterAssignmentEventsInput;
}
