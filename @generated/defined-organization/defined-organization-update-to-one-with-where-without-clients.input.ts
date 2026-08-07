import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationUpdateWithoutClientsInput } from './defined-organization-update-without-clients.input';

@InputType()
export class DefinedOrganizationUpdateToOneWithWhereWithoutClientsInput {

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;

    @Field(() => DefinedOrganizationUpdateWithoutClientsInput, {nullable:false})
    @Type(() => DefinedOrganizationUpdateWithoutClientsInput)
    data!: DefinedOrganizationUpdateWithoutClientsInput;
}
