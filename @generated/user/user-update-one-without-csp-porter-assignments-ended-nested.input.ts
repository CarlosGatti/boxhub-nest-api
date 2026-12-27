import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutCspPorterAssignmentsEndedInput } from './user-create-without-csp-porter-assignments-ended.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutCspPorterAssignmentsEndedInput } from './user-create-or-connect-without-csp-porter-assignments-ended.input';
import { UserUpsertWithoutCspPorterAssignmentsEndedInput } from './user-upsert-without-csp-porter-assignments-ended.input';
import { UserWhereInput } from './user-where.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { UserUpdateToOneWithWhereWithoutCspPorterAssignmentsEndedInput } from './user-update-to-one-with-where-without-csp-porter-assignments-ended.input';

@InputType()
export class UserUpdateOneWithoutCspPorterAssignmentsEndedNestedInput {

    @Field(() => UserCreateWithoutCspPorterAssignmentsEndedInput, {nullable:true})
    @Type(() => UserCreateWithoutCspPorterAssignmentsEndedInput)
    create?: UserCreateWithoutCspPorterAssignmentsEndedInput;

    @Field(() => UserCreateOrConnectWithoutCspPorterAssignmentsEndedInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutCspPorterAssignmentsEndedInput)
    connectOrCreate?: UserCreateOrConnectWithoutCspPorterAssignmentsEndedInput;

    @Field(() => UserUpsertWithoutCspPorterAssignmentsEndedInput, {nullable:true})
    @Type(() => UserUpsertWithoutCspPorterAssignmentsEndedInput)
    upsert?: UserUpsertWithoutCspPorterAssignmentsEndedInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    disconnect?: UserWhereInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    delete?: UserWhereInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserUpdateToOneWithWhereWithoutCspPorterAssignmentsEndedInput, {nullable:true})
    @Type(() => UserUpdateToOneWithWhereWithoutCspPorterAssignmentsEndedInput)
    update?: UserUpdateToOneWithWhereWithoutCspPorterAssignmentsEndedInput;
}
