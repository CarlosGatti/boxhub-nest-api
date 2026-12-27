import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserUpdateWithoutCspDeescalationRequestsCreatedInput } from './user-update-without-csp-deescalation-requests-created.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspDeescalationRequestsCreatedInput } from './user-create-without-csp-deescalation-requests-created.input';
import { UserWhereInput } from './user-where.input';

@InputType()
export class UserUpsertWithoutCspDeescalationRequestsCreatedInput {

    @Field(() => UserUpdateWithoutCspDeescalationRequestsCreatedInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspDeescalationRequestsCreatedInput)
    update!: UserUpdateWithoutCspDeescalationRequestsCreatedInput;

    @Field(() => UserCreateWithoutCspDeescalationRequestsCreatedInput, {nullable:false})
    @Type(() => UserCreateWithoutCspDeescalationRequestsCreatedInput)
    create!: UserCreateWithoutCspDeescalationRequestsCreatedInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;
}
