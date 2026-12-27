import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspPorterAssignmentsEndedInput } from './user-create-without-csp-porter-assignments-ended.input';

@InputType()
export class UserCreateOrConnectWithoutCspPorterAssignmentsEndedInput {

    @Field(() => UserWhereUniqueInput, {nullable:false})
    @Type(() => UserWhereUniqueInput)
    where!: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserCreateWithoutCspPorterAssignmentsEndedInput, {nullable:false})
    @Type(() => UserCreateWithoutCspPorterAssignmentsEndedInput)
    create!: UserCreateWithoutCspPorterAssignmentsEndedInput;
}
