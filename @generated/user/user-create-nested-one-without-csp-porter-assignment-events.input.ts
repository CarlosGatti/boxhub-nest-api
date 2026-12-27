import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutCspPorterAssignmentEventsInput } from './user-create-without-csp-porter-assignment-events.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutCspPorterAssignmentEventsInput } from './user-create-or-connect-without-csp-porter-assignment-events.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';

@InputType()
export class UserCreateNestedOneWithoutCspPorterAssignmentEventsInput {

    @Field(() => UserCreateWithoutCspPorterAssignmentEventsInput, {nullable:true})
    @Type(() => UserCreateWithoutCspPorterAssignmentEventsInput)
    create?: UserCreateWithoutCspPorterAssignmentEventsInput;

    @Field(() => UserCreateOrConnectWithoutCspPorterAssignmentEventsInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutCspPorterAssignmentEventsInput)
    connectOrCreate?: UserCreateOrConnectWithoutCspPorterAssignmentEventsInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;
}
