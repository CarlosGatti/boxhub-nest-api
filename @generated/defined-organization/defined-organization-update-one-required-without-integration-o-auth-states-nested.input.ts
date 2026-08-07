import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationCreateWithoutIntegrationOAuthStatesInput } from './defined-organization-create-without-integration-o-auth-states.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateOrConnectWithoutIntegrationOAuthStatesInput } from './defined-organization-create-or-connect-without-integration-o-auth-states.input';
import { DefinedOrganizationUpsertWithoutIntegrationOAuthStatesInput } from './defined-organization-upsert-without-integration-o-auth-states.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';
import { DefinedOrganizationUpdateToOneWithWhereWithoutIntegrationOAuthStatesInput } from './defined-organization-update-to-one-with-where-without-integration-o-auth-states.input';

@InputType()
export class DefinedOrganizationUpdateOneRequiredWithoutIntegrationOAuthStatesNestedInput {

    @Field(() => DefinedOrganizationCreateWithoutIntegrationOAuthStatesInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateWithoutIntegrationOAuthStatesInput)
    create?: DefinedOrganizationCreateWithoutIntegrationOAuthStatesInput;

    @Field(() => DefinedOrganizationCreateOrConnectWithoutIntegrationOAuthStatesInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateOrConnectWithoutIntegrationOAuthStatesInput)
    connectOrCreate?: DefinedOrganizationCreateOrConnectWithoutIntegrationOAuthStatesInput;

    @Field(() => DefinedOrganizationUpsertWithoutIntegrationOAuthStatesInput, {nullable:true})
    @Type(() => DefinedOrganizationUpsertWithoutIntegrationOAuthStatesInput)
    upsert?: DefinedOrganizationUpsertWithoutIntegrationOAuthStatesInput;

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;

    @Field(() => DefinedOrganizationUpdateToOneWithWhereWithoutIntegrationOAuthStatesInput, {nullable:true})
    @Type(() => DefinedOrganizationUpdateToOneWithWhereWithoutIntegrationOAuthStatesInput)
    update?: DefinedOrganizationUpdateToOneWithWhereWithoutIntegrationOAuthStatesInput;
}
