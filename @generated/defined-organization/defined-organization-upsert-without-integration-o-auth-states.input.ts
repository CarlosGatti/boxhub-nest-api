import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationUpdateWithoutIntegrationOAuthStatesInput } from './defined-organization-update-without-integration-o-auth-states.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateWithoutIntegrationOAuthStatesInput } from './defined-organization-create-without-integration-o-auth-states.input';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';

@InputType()
export class DefinedOrganizationUpsertWithoutIntegrationOAuthStatesInput {

    @Field(() => DefinedOrganizationUpdateWithoutIntegrationOAuthStatesInput, {nullable:false})
    @Type(() => DefinedOrganizationUpdateWithoutIntegrationOAuthStatesInput)
    update!: DefinedOrganizationUpdateWithoutIntegrationOAuthStatesInput;

    @Field(() => DefinedOrganizationCreateWithoutIntegrationOAuthStatesInput, {nullable:false})
    @Type(() => DefinedOrganizationCreateWithoutIntegrationOAuthStatesInput)
    create!: DefinedOrganizationCreateWithoutIntegrationOAuthStatesInput;

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;
}
