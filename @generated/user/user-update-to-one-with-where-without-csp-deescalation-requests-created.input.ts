import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserWhereInput } from './user-where.input';
import { Type } from 'class-transformer';
import { UserUpdateWithoutCspDeescalationRequestsCreatedInput } from './user-update-without-csp-deescalation-requests-created.input';

@InputType()
export class UserUpdateToOneWithWhereWithoutCspDeescalationRequestsCreatedInput {

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;

    @Field(() => UserUpdateWithoutCspDeescalationRequestsCreatedInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspDeescalationRequestsCreatedInput)
    data!: UserUpdateWithoutCspDeescalationRequestsCreatedInput;
}
