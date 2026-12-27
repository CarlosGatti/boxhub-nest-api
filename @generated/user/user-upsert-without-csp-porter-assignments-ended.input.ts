import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserUpdateWithoutCspPorterAssignmentsEndedInput } from './user-update-without-csp-porter-assignments-ended.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspPorterAssignmentsEndedInput } from './user-create-without-csp-porter-assignments-ended.input';
import { UserWhereInput } from './user-where.input';

@InputType()
export class UserUpsertWithoutCspPorterAssignmentsEndedInput {

    @Field(() => UserUpdateWithoutCspPorterAssignmentsEndedInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspPorterAssignmentsEndedInput)
    update!: UserUpdateWithoutCspPorterAssignmentsEndedInput;

    @Field(() => UserCreateWithoutCspPorterAssignmentsEndedInput, {nullable:false})
    @Type(() => UserCreateWithoutCspPorterAssignmentsEndedInput)
    create!: UserCreateWithoutCspPorterAssignmentsEndedInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;
}
