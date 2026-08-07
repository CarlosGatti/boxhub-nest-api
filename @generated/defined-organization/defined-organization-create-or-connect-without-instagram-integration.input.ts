import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateWithoutInstagramIntegrationInput } from './defined-organization-create-without-instagram-integration.input';

@InputType()
export class DefinedOrganizationCreateOrConnectWithoutInstagramIntegrationInput {

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;

    @Field(() => DefinedOrganizationCreateWithoutInstagramIntegrationInput, {nullable:false})
    @Type(() => DefinedOrganizationCreateWithoutInstagramIntegrationInput)
    create!: DefinedOrganizationCreateWithoutInstagramIntegrationInput;
}
