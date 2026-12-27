import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserUpdateWithoutCspDeescalationEventsInput } from './user-update-without-csp-deescalation-events.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspDeescalationEventsInput } from './user-create-without-csp-deescalation-events.input';
import { UserWhereInput } from './user-where.input';

@InputType()
export class UserUpsertWithoutCspDeescalationEventsInput {

    @Field(() => UserUpdateWithoutCspDeescalationEventsInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspDeescalationEventsInput)
    update!: UserUpdateWithoutCspDeescalationEventsInput;

    @Field(() => UserCreateWithoutCspDeescalationEventsInput, {nullable:false})
    @Type(() => UserCreateWithoutCspDeescalationEventsInput)
    create!: UserCreateWithoutCspDeescalationEventsInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;
}
