import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserWhereInput } from './user-where.input';
import { Type } from 'class-transformer';
import { UserUpdateWithoutDefinedInstagramIntegrationsConnectedInput } from './user-update-without-defined-instagram-integrations-connected.input';

@InputType()
export class UserUpdateToOneWithWhereWithoutDefinedInstagramIntegrationsConnectedInput {

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;

    @Field(() => UserUpdateWithoutDefinedInstagramIntegrationsConnectedInput, {nullable:false})
    @Type(() => UserUpdateWithoutDefinedInstagramIntegrationsConnectedInput)
    data!: UserUpdateWithoutDefinedInstagramIntegrationsConnectedInput;
}
