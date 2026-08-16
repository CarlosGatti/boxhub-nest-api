import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationFormDefinitionCreateInput } from './defined-organization-form-definition-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneDefinedOrganizationFormDefinitionArgs {

    @Field(() => DefinedOrganizationFormDefinitionCreateInput, {nullable:false})
    @Type(() => DefinedOrganizationFormDefinitionCreateInput)
    data!: DefinedOrganizationFormDefinitionCreateInput;
}
