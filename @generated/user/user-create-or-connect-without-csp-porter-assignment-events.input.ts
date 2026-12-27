import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspPorterAssignmentEventsInput } from './user-create-without-csp-porter-assignment-events.input';

@InputType()
export class UserCreateOrConnectWithoutCspPorterAssignmentEventsInput {

    @Field(() => UserWhereUniqueInput, {nullable:false})
    @Type(() => UserWhereUniqueInput)
    where!: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserCreateWithoutCspPorterAssignmentEventsInput, {nullable:false})
    @Type(() => UserCreateWithoutCspPorterAssignmentEventsInput)
    create!: UserCreateWithoutCspPorterAssignmentEventsInput;
}
