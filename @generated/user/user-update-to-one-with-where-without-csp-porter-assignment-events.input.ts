import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserWhereInput } from './user-where.input';
import { Type } from 'class-transformer';
import { UserUpdateWithoutCspPorterAssignmentEventsInput } from './user-update-without-csp-porter-assignment-events.input';

@InputType()
export class UserUpdateToOneWithWhereWithoutCspPorterAssignmentEventsInput {

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;

    @Field(() => UserUpdateWithoutCspPorterAssignmentEventsInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspPorterAssignmentEventsInput)
    data!: UserUpdateWithoutCspPorterAssignmentEventsInput;
}
