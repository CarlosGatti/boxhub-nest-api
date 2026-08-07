import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutDefinedIntegrationOAuthStatesInput } from './user-create-without-defined-integration-o-auth-states.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutDefinedIntegrationOAuthStatesInput } from './user-create-or-connect-without-defined-integration-o-auth-states.input';
import { UserUpsertWithoutDefinedIntegrationOAuthStatesInput } from './user-upsert-without-defined-integration-o-auth-states.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { UserUpdateToOneWithWhereWithoutDefinedIntegrationOAuthStatesInput } from './user-update-to-one-with-where-without-defined-integration-o-auth-states.input';

@InputType()
export class UserUpdateOneRequiredWithoutDefinedIntegrationOAuthStatesNestedInput {

    @Field(() => UserCreateWithoutDefinedIntegrationOAuthStatesInput, {nullable:true})
    @Type(() => UserCreateWithoutDefinedIntegrationOAuthStatesInput)
    create?: UserCreateWithoutDefinedIntegrationOAuthStatesInput;

    @Field(() => UserCreateOrConnectWithoutDefinedIntegrationOAuthStatesInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutDefinedIntegrationOAuthStatesInput)
    connectOrCreate?: UserCreateOrConnectWithoutDefinedIntegrationOAuthStatesInput;

    @Field(() => UserUpsertWithoutDefinedIntegrationOAuthStatesInput, {nullable:true})
    @Type(() => UserUpsertWithoutDefinedIntegrationOAuthStatesInput)
    upsert?: UserUpsertWithoutDefinedIntegrationOAuthStatesInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserUpdateToOneWithWhereWithoutDefinedIntegrationOAuthStatesInput, {nullable:true})
    @Type(() => UserUpdateToOneWithWhereWithoutDefinedIntegrationOAuthStatesInput)
    update?: UserUpdateToOneWithWhereWithoutDefinedIntegrationOAuthStatesInput;
}
