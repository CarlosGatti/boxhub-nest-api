import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { DefinedOrganizationCreateNestedOneWithoutFormDefinitionsInput } from '../defined-organization/defined-organization-create-nested-one-without-form-definitions.input';

@InputType()
export class DefinedOrganizationFormDefinitionCreateInput {

    @Field(() => String, {nullable:false})
    key!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => GraphQLJSON, {nullable:false})
    schema!: any;

    @Field(() => String, {nullable:true})
    notificationEmail?: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => DefinedOrganizationCreateNestedOneWithoutFormDefinitionsInput, {nullable:false})
    organization!: DefinedOrganizationCreateNestedOneWithoutFormDefinitionsInput;
}
