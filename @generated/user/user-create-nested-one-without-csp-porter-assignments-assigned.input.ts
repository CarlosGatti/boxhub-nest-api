import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutCspPorterAssignmentsAssignedInput } from './user-create-without-csp-porter-assignments-assigned.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutCspPorterAssignmentsAssignedInput } from './user-create-or-connect-without-csp-porter-assignments-assigned.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';

@InputType()
export class UserCreateNestedOneWithoutCspPorterAssignmentsAssignedInput {

    @Field(() => UserCreateWithoutCspPorterAssignmentsAssignedInput, {nullable:true})
    @Type(() => UserCreateWithoutCspPorterAssignmentsAssignedInput)
    create?: UserCreateWithoutCspPorterAssignmentsAssignedInput;

    @Field(() => UserCreateOrConnectWithoutCspPorterAssignmentsAssignedInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutCspPorterAssignmentsAssignedInput)
    connectOrCreate?: UserCreateOrConnectWithoutCspPorterAssignmentsAssignedInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;
}
