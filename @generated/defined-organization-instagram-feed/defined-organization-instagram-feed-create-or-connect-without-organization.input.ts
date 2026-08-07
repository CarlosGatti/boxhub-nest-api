import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationInstagramFeedWhereUniqueInput } from './defined-organization-instagram-feed-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramFeedCreateWithoutOrganizationInput } from './defined-organization-instagram-feed-create-without-organization.input';

@InputType()
export class DefinedOrganizationInstagramFeedCreateOrConnectWithoutOrganizationInput {

    @Field(() => DefinedOrganizationInstagramFeedWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramFeedWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationInstagramFeedWhereUniqueInput, 'id' | 'organizationId'>;

    @Field(() => DefinedOrganizationInstagramFeedCreateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramFeedCreateWithoutOrganizationInput)
    create!: DefinedOrganizationInstagramFeedCreateWithoutOrganizationInput;
}
