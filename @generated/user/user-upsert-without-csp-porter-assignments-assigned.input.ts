import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserUpdateWithoutCspPorterAssignmentsAssignedInput } from './user-update-without-csp-porter-assignments-assigned.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspPorterAssignmentsAssignedInput } from './user-create-without-csp-porter-assignments-assigned.input';
import { UserWhereInput } from './user-where.input';

@InputType()
export class UserUpsertWithoutCspPorterAssignmentsAssignedInput {

    @Field(() => UserUpdateWithoutCspPorterAssignmentsAssignedInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspPorterAssignmentsAssignedInput)
    update!: UserUpdateWithoutCspPorterAssignmentsAssignedInput;

    @Field(() => UserCreateWithoutCspPorterAssignmentsAssignedInput, {nullable:false})
    @Type(() => UserCreateWithoutCspPorterAssignmentsAssignedInput)
    create!: UserCreateWithoutCspPorterAssignmentsAssignedInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;
}
