import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationFormDefinitionCreateManyOrganizationInput } from './defined-organization-form-definition-create-many-organization.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedOrganizationFormDefinitionCreateManyOrganizationInputEnvelope {

    @Field(() => [DefinedOrganizationFormDefinitionCreateManyOrganizationInput], {nullable:false})
    @Type(() => DefinedOrganizationFormDefinitionCreateManyOrganizationInput)
    data!: Array<DefinedOrganizationFormDefinitionCreateManyOrganizationInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
