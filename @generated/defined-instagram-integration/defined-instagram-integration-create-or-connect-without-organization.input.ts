import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedInstagramIntegrationWhereUniqueInput } from './defined-instagram-integration-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedInstagramIntegrationCreateWithoutOrganizationInput } from './defined-instagram-integration-create-without-organization.input';

@InputType()
export class DefinedInstagramIntegrationCreateOrConnectWithoutOrganizationInput {

    @Field(() => DefinedInstagramIntegrationWhereUniqueInput, {nullable:false})
    @Type(() => DefinedInstagramIntegrationWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedInstagramIntegrationWhereUniqueInput, 'id' | 'organizationId'>;

    @Field(() => DefinedInstagramIntegrationCreateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedInstagramIntegrationCreateWithoutOrganizationInput)
    create!: DefinedInstagramIntegrationCreateWithoutOrganizationInput;
}
