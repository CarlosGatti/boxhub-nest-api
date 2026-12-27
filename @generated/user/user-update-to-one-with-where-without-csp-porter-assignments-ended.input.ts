import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserWhereInput } from './user-where.input';
import { Type } from 'class-transformer';
import { UserUpdateWithoutCspPorterAssignmentsEndedInput } from './user-update-without-csp-porter-assignments-ended.input';

@InputType()
export class UserUpdateToOneWithWhereWithoutCspPorterAssignmentsEndedInput {

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;

    @Field(() => UserUpdateWithoutCspPorterAssignmentsEndedInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspPorterAssignmentsEndedInput)
    data!: UserUpdateWithoutCspPorterAssignmentsEndedInput;
}
