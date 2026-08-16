import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationFormDefinitionWhereInput } from './defined-organization-form-definition-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyDefinedOrganizationFormDefinitionArgs {

    @Field(() => DefinedOrganizationFormDefinitionWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationFormDefinitionWhereInput)
    where?: DefinedOrganizationFormDefinitionWhereInput;
}
