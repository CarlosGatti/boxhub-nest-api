import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserWhereInput } from './user-where.input';
import { Type } from 'class-transformer';
import { UserUpdateWithoutCspDeescalationEventsInput } from './user-update-without-csp-deescalation-events.input';

@InputType()
export class UserUpdateToOneWithWhereWithoutCspDeescalationEventsInput {

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;

    @Field(() => UserUpdateWithoutCspDeescalationEventsInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspDeescalationEventsInput)
    data!: UserUpdateWithoutCspDeescalationEventsInput;
}
