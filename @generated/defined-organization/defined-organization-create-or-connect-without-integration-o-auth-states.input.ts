import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateWithoutIntegrationOAuthStatesInput } from './defined-organization-create-without-integration-o-auth-states.input';

@InputType()
export class DefinedOrganizationCreateOrConnectWithoutIntegrationOAuthStatesInput {

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;

    @Field(() => DefinedOrganizationCreateWithoutIntegrationOAuthStatesInput, {nullable:false})
    @Type(() => DefinedOrganizationCreateWithoutIntegrationOAuthStatesInput)
    create!: DefinedOrganizationCreateWithoutIntegrationOAuthStatesInput;
}
