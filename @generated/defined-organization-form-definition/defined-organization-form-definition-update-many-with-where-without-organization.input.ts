import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationFormDefinitionScalarWhereInput } from './defined-organization-form-definition-scalar-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationFormDefinitionUpdateManyMutationInput } from './defined-organization-form-definition-update-many-mutation.input';

@InputType()
export class DefinedOrganizationFormDefinitionUpdateManyWithWhereWithoutOrganizationInput {

    @Field(() => DefinedOrganizationFormDefinitionScalarWhereInput, {nullable:false})
    @Type(() => DefinedOrganizationFormDefinitionScalarWhereInput)
    where!: DefinedOrganizationFormDefinitionScalarWhereInput;

    @Field(() => DefinedOrganizationFormDefinitionUpdateManyMutationInput, {nullable:false})
    @Type(() => DefinedOrganizationFormDefinitionUpdateManyMutationInput)
    data!: DefinedOrganizationFormDefinitionUpdateManyMutationInput;
}
