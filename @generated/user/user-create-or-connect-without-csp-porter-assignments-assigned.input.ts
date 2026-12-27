import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspPorterAssignmentsAssignedInput } from './user-create-without-csp-porter-assignments-assigned.input';

@InputType()
export class UserCreateOrConnectWithoutCspPorterAssignmentsAssignedInput {

    @Field(() => UserWhereUniqueInput, {nullable:false})
    @Type(() => UserWhereUniqueInput)
    where!: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserCreateWithoutCspPorterAssignmentsAssignedInput, {nullable:false})
    @Type(() => UserCreateWithoutCspPorterAssignmentsAssignedInput)
    create!: UserCreateWithoutCspPorterAssignmentsAssignedInput;
}
