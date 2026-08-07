import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutDefinedIntegrationOAuthStatesInput } from './user-create-without-defined-integration-o-auth-states.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutDefinedIntegrationOAuthStatesInput } from './user-create-or-connect-without-defined-integration-o-auth-states.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';

@InputType()
export class UserCreateNestedOneWithoutDefinedIntegrationOAuthStatesInput {

    @Field(() => UserCreateWithoutDefinedIntegrationOAuthStatesInput, {nullable:true})
    @Type(() => UserCreateWithoutDefinedIntegrationOAuthStatesInput)
    create?: UserCreateWithoutDefinedIntegrationOAuthStatesInput;

    @Field(() => UserCreateOrConnectWithoutDefinedIntegrationOAuthStatesInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutDefinedIntegrationOAuthStatesInput)
    connectOrCreate?: UserCreateOrConnectWithoutDefinedIntegrationOAuthStatesInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;
}
