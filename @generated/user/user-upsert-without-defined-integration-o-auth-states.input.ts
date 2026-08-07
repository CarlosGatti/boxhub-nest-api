import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserUpdateWithoutDefinedIntegrationOAuthStatesInput } from './user-update-without-defined-integration-o-auth-states.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutDefinedIntegrationOAuthStatesInput } from './user-create-without-defined-integration-o-auth-states.input';
import { UserWhereInput } from './user-where.input';

@InputType()
export class UserUpsertWithoutDefinedIntegrationOAuthStatesInput {

    @Field(() => UserUpdateWithoutDefinedIntegrationOAuthStatesInput, {nullable:false})
    @Type(() => UserUpdateWithoutDefinedIntegrationOAuthStatesInput)
    update!: UserUpdateWithoutDefinedIntegrationOAuthStatesInput;

    @Field(() => UserCreateWithoutDefinedIntegrationOAuthStatesInput, {nullable:false})
    @Type(() => UserCreateWithoutDefinedIntegrationOAuthStatesInput)
    create!: UserCreateWithoutDefinedIntegrationOAuthStatesInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;
}
