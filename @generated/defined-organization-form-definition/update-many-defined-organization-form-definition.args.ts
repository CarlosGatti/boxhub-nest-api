import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationFormDefinitionUpdateManyMutationInput } from './defined-organization-form-definition-update-many-mutation.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationFormDefinitionWhereInput } from './defined-organization-form-definition-where.input';

@ArgsType()
export class UpdateManyDefinedOrganizationFormDefinitionArgs {

    @Field(() => DefinedOrganizationFormDefinitionUpdateManyMutationInput, {nullable:false})
    @Type(() => DefinedOrganizationFormDefinitionUpdateManyMutationInput)
    data!: DefinedOrganizationFormDefinitionUpdateManyMutationInput;

    @Field(() => DefinedOrganizationFormDefinitionWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationFormDefinitionWhereInput)
    where?: DefinedOrganizationFormDefinitionWhereInput;
}
