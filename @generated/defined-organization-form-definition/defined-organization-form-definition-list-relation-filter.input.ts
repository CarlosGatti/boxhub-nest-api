import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationFormDefinitionWhereInput } from './defined-organization-form-definition-where.input';

@InputType()
export class DefinedOrganizationFormDefinitionListRelationFilter {

    @Field(() => DefinedOrganizationFormDefinitionWhereInput, {nullable:true})
    every?: DefinedOrganizationFormDefinitionWhereInput;

    @Field(() => DefinedOrganizationFormDefinitionWhereInput, {nullable:true})
    some?: DefinedOrganizationFormDefinitionWhereInput;

    @Field(() => DefinedOrganizationFormDefinitionWhereInput, {nullable:true})
    none?: DefinedOrganizationFormDefinitionWhereInput;
}
