import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserUpdateWithoutCspPorterAssignmentEventsInput } from './user-update-without-csp-porter-assignment-events.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspPorterAssignmentEventsInput } from './user-create-without-csp-porter-assignment-events.input';
import { UserWhereInput } from './user-where.input';

@InputType()
export class UserUpsertWithoutCspPorterAssignmentEventsInput {

    @Field(() => UserUpdateWithoutCspPorterAssignmentEventsInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspPorterAssignmentEventsInput)
    update!: UserUpdateWithoutCspPorterAssignmentEventsInput;

    @Field(() => UserCreateWithoutCspPorterAssignmentEventsInput, {nullable:false})
    @Type(() => UserCreateWithoutCspPorterAssignmentEventsInput)
    create!: UserCreateWithoutCspPorterAssignmentEventsInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;
}
