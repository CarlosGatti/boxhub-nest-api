import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationUpdateWithoutInstagramIntegrationInput } from './defined-organization-update-without-instagram-integration.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateWithoutInstagramIntegrationInput } from './defined-organization-create-without-instagram-integration.input';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';

@InputType()
export class DefinedOrganizationUpsertWithoutInstagramIntegrationInput {

    @Field(() => DefinedOrganizationUpdateWithoutInstagramIntegrationInput, {nullable:false})
    @Type(() => DefinedOrganizationUpdateWithoutInstagramIntegrationInput)
    update!: DefinedOrganizationUpdateWithoutInstagramIntegrationInput;

    @Field(() => DefinedOrganizationCreateWithoutInstagramIntegrationInput, {nullable:false})
    @Type(() => DefinedOrganizationCreateWithoutInstagramIntegrationInput)
    create!: DefinedOrganizationCreateWithoutInstagramIntegrationInput;

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;
}
