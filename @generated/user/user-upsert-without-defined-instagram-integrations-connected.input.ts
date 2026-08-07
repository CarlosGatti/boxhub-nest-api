import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserUpdateWithoutDefinedInstagramIntegrationsConnectedInput } from './user-update-without-defined-instagram-integrations-connected.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutDefinedInstagramIntegrationsConnectedInput } from './user-create-without-defined-instagram-integrations-connected.input';
import { UserWhereInput } from './user-where.input';

@InputType()
export class UserUpsertWithoutDefinedInstagramIntegrationsConnectedInput {

    @Field(() => UserUpdateWithoutDefinedInstagramIntegrationsConnectedInput, {nullable:false})
    @Type(() => UserUpdateWithoutDefinedInstagramIntegrationsConnectedInput)
    update!: UserUpdateWithoutDefinedInstagramIntegrationsConnectedInput;

    @Field(() => UserCreateWithoutDefinedInstagramIntegrationsConnectedInput, {nullable:false})
    @Type(() => UserCreateWithoutDefinedInstagramIntegrationsConnectedInput)
    create!: UserCreateWithoutDefinedInstagramIntegrationsConnectedInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;
}
