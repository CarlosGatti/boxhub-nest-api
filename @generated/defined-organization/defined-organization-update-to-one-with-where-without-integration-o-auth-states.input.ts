import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationUpdateWithoutIntegrationOAuthStatesInput } from './defined-organization-update-without-integration-o-auth-states.input';

@InputType()
export class DefinedOrganizationUpdateToOneWithWhereWithoutIntegrationOAuthStatesInput {

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;

    @Field(() => DefinedOrganizationUpdateWithoutIntegrationOAuthStatesInput, {nullable:false})
    @Type(() => DefinedOrganizationUpdateWithoutIntegrationOAuthStatesInput)
    data!: DefinedOrganizationUpdateWithoutIntegrationOAuthStatesInput;
}
