import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserWhereInput } from './user-where.input';
import { Type } from 'class-transformer';
import { UserUpdateWithoutDefinedIntegrationOAuthStatesInput } from './user-update-without-defined-integration-o-auth-states.input';

@InputType()
export class UserUpdateToOneWithWhereWithoutDefinedIntegrationOAuthStatesInput {

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;

    @Field(() => UserUpdateWithoutDefinedIntegrationOAuthStatesInput, {nullable:false})
    @Type(() => UserUpdateWithoutDefinedIntegrationOAuthStatesInput)
    data!: UserUpdateWithoutDefinedIntegrationOAuthStatesInput;
}
