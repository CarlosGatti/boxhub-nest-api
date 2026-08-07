import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationUpdateWithoutInstagramIntegrationInput } from './defined-organization-update-without-instagram-integration.input';

@InputType()
export class DefinedOrganizationUpdateToOneWithWhereWithoutInstagramIntegrationInput {

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;

    @Field(() => DefinedOrganizationUpdateWithoutInstagramIntegrationInput, {nullable:false})
    @Type(() => DefinedOrganizationUpdateWithoutInstagramIntegrationInput)
    data!: DefinedOrganizationUpdateWithoutInstagramIntegrationInput;
}
