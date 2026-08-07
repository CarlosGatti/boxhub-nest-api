import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationUpdateWithoutClientsInput } from './defined-organization-update-without-clients.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateWithoutClientsInput } from './defined-organization-create-without-clients.input';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';

@InputType()
export class DefinedOrganizationUpsertWithoutClientsInput {

    @Field(() => DefinedOrganizationUpdateWithoutClientsInput, {nullable:false})
    @Type(() => DefinedOrganizationUpdateWithoutClientsInput)
    update!: DefinedOrganizationUpdateWithoutClientsInput;

    @Field(() => DefinedOrganizationCreateWithoutClientsInput, {nullable:false})
    @Type(() => DefinedOrganizationCreateWithoutClientsInput)
    create!: DefinedOrganizationCreateWithoutClientsInput;

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;
}
