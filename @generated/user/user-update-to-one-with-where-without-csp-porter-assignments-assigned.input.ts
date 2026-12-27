import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserWhereInput } from './user-where.input';
import { Type } from 'class-transformer';
import { UserUpdateWithoutCspPorterAssignmentsAssignedInput } from './user-update-without-csp-porter-assignments-assigned.input';

@InputType()
export class UserUpdateToOneWithWhereWithoutCspPorterAssignmentsAssignedInput {

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;

    @Field(() => UserUpdateWithoutCspPorterAssignmentsAssignedInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspPorterAssignmentsAssignedInput)
    data!: UserUpdateWithoutCspPorterAssignmentsAssignedInput;
}
