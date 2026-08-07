import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutDefinedInstagramIntegrationsConnectedInput } from './user-create-without-defined-instagram-integrations-connected.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutDefinedInstagramIntegrationsConnectedInput } from './user-create-or-connect-without-defined-instagram-integrations-connected.input';
import { UserUpsertWithoutDefinedInstagramIntegrationsConnectedInput } from './user-upsert-without-defined-instagram-integrations-connected.input';
import { UserWhereInput } from './user-where.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { UserUpdateToOneWithWhereWithoutDefinedInstagramIntegrationsConnectedInput } from './user-update-to-one-with-where-without-defined-instagram-integrations-connected.input';

@InputType()
export class UserUpdateOneWithoutDefinedInstagramIntegrationsConnectedNestedInput {

    @Field(() => UserCreateWithoutDefinedInstagramIntegrationsConnectedInput, {nullable:true})
    @Type(() => UserCreateWithoutDefinedInstagramIntegrationsConnectedInput)
    create?: UserCreateWithoutDefinedInstagramIntegrationsConnectedInput;

    @Field(() => UserCreateOrConnectWithoutDefinedInstagramIntegrationsConnectedInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutDefinedInstagramIntegrationsConnectedInput)
    connectOrCreate?: UserCreateOrConnectWithoutDefinedInstagramIntegrationsConnectedInput;

    @Field(() => UserUpsertWithoutDefinedInstagramIntegrationsConnectedInput, {nullable:true})
    @Type(() => UserUpsertWithoutDefinedInstagramIntegrationsConnectedInput)
    upsert?: UserUpsertWithoutDefinedInstagramIntegrationsConnectedInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    disconnect?: UserWhereInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    delete?: UserWhereInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserUpdateToOneWithWhereWithoutDefinedInstagramIntegrationsConnectedInput, {nullable:true})
    @Type(() => UserUpdateToOneWithWhereWithoutDefinedInstagramIntegrationsConnectedInput)
    update?: UserUpdateToOneWithWhereWithoutDefinedInstagramIntegrationsConnectedInput;
}
