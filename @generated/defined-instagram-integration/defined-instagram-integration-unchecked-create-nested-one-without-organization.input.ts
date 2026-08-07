import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedInstagramIntegrationCreateWithoutOrganizationInput } from './defined-instagram-integration-create-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedInstagramIntegrationCreateOrConnectWithoutOrganizationInput } from './defined-instagram-integration-create-or-connect-without-organization.input';
import { Prisma } from '@prisma/client';
import { DefinedInstagramIntegrationWhereUniqueInput } from './defined-instagram-integration-where-unique.input';

@InputType()
export class DefinedInstagramIntegrationUncheckedCreateNestedOneWithoutOrganizationInput {

    @Field(() => DefinedInstagramIntegrationCreateWithoutOrganizationInput, {nullable:true})
    @Type(() => DefinedInstagramIntegrationCreateWithoutOrganizationInput)
    create?: DefinedInstagramIntegrationCreateWithoutOrganizationInput;

    @Field(() => DefinedInstagramIntegrationCreateOrConnectWithoutOrganizationInput, {nullable:true})
    @Type(() => DefinedInstagramIntegrationCreateOrConnectWithoutOrganizationInput)
    connectOrCreate?: DefinedInstagramIntegrationCreateOrConnectWithoutOrganizationInput;

    @Field(() => DefinedInstagramIntegrationWhereUniqueInput, {nullable:true})
    @Type(() => DefinedInstagramIntegrationWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedInstagramIntegrationWhereUniqueInput, 'id' | 'organizationId'>;
}
