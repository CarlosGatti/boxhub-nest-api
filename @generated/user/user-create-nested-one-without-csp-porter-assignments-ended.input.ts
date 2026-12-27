import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutCspPorterAssignmentsEndedInput } from './user-create-without-csp-porter-assignments-ended.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutCspPorterAssignmentsEndedInput } from './user-create-or-connect-without-csp-porter-assignments-ended.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';

@InputType()
export class UserCreateNestedOneWithoutCspPorterAssignmentsEndedInput {

    @Field(() => UserCreateWithoutCspPorterAssignmentsEndedInput, {nullable:true})
    @Type(() => UserCreateWithoutCspPorterAssignmentsEndedInput)
    create?: UserCreateWithoutCspPorterAssignmentsEndedInput;

    @Field(() => UserCreateOrConnectWithoutCspPorterAssignmentsEndedInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutCspPorterAssignmentsEndedInput)
    connectOrCreate?: UserCreateOrConnectWithoutCspPorterAssignmentsEndedInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;
}
