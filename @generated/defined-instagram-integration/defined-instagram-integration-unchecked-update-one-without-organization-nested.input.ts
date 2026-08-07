import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedInstagramIntegrationCreateWithoutOrganizationInput } from './defined-instagram-integration-create-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedInstagramIntegrationCreateOrConnectWithoutOrganizationInput } from './defined-instagram-integration-create-or-connect-without-organization.input';
import { DefinedInstagramIntegrationUpsertWithoutOrganizationInput } from './defined-instagram-integration-upsert-without-organization.input';
import { DefinedInstagramIntegrationWhereInput } from './defined-instagram-integration-where.input';
import { Prisma } from '@prisma/client';
import { DefinedInstagramIntegrationWhereUniqueInput } from './defined-instagram-integration-where-unique.input';
import { DefinedInstagramIntegrationUpdateToOneWithWhereWithoutOrganizationInput } from './defined-instagram-integration-update-to-one-with-where-without-organization.input';

@InputType()
export class DefinedInstagramIntegrationUncheckedUpdateOneWithoutOrganizationNestedInput {

    @Field(() => DefinedInstagramIntegrationCreateWithoutOrganizationInput, {nullable:true})
    @Type(() => DefinedInstagramIntegrationCreateWithoutOrganizationInput)
    create?: DefinedInstagramIntegrationCreateWithoutOrganizationInput;

    @Field(() => DefinedInstagramIntegrationCreateOrConnectWithoutOrganizationInput, {nullable:true})
    @Type(() => DefinedInstagramIntegrationCreateOrConnectWithoutOrganizationInput)
    connectOrCreate?: DefinedInstagramIntegrationCreateOrConnectWithoutOrganizationInput;

    @Field(() => DefinedInstagramIntegrationUpsertWithoutOrganizationInput, {nullable:true})
    @Type(() => DefinedInstagramIntegrationUpsertWithoutOrganizationInput)
    upsert?: DefinedInstagramIntegrationUpsertWithoutOrganizationInput;

    @Field(() => DefinedInstagramIntegrationWhereInput, {nullable:true})
    @Type(() => DefinedInstagramIntegrationWhereInput)
    disconnect?: DefinedInstagramIntegrationWhereInput;

    @Field(() => DefinedInstagramIntegrationWhereInput, {nullable:true})
    @Type(() => DefinedInstagramIntegrationWhereInput)
    delete?: DefinedInstagramIntegrationWhereInput;

    @Field(() => DefinedInstagramIntegrationWhereUniqueInput, {nullable:true})
    @Type(() => DefinedInstagramIntegrationWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedInstagramIntegrationWhereUniqueInput, 'id' | 'organizationId'>;

    @Field(() => DefinedInstagramIntegrationUpdateToOneWithWhereWithoutOrganizationInput, {nullable:true})
    @Type(() => DefinedInstagramIntegrationUpdateToOneWithWhereWithoutOrganizationInput)
    update?: DefinedInstagramIntegrationUpdateToOneWithWhereWithoutOrganizationInput;
}
