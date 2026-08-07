import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedIntegrationOAuthStateCreateManyOrganizationInput } from './defined-integration-o-auth-state-create-many-organization.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedIntegrationOAuthStateCreateManyOrganizationInputEnvelope {

    @Field(() => [DefinedIntegrationOAuthStateCreateManyOrganizationInput], {nullable:false})
    @Type(() => DefinedIntegrationOAuthStateCreateManyOrganizationInput)
    data!: Array<DefinedIntegrationOAuthStateCreateManyOrganizationInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
