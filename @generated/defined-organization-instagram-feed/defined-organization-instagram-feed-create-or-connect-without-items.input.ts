import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationInstagramFeedWhereUniqueInput } from './defined-organization-instagram-feed-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramFeedCreateWithoutItemsInput } from './defined-organization-instagram-feed-create-without-items.input';

@InputType()
export class DefinedOrganizationInstagramFeedCreateOrConnectWithoutItemsInput {

    @Field(() => DefinedOrganizationInstagramFeedWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramFeedWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationInstagramFeedWhereUniqueInput, 'id' | 'organizationId'>;

    @Field(() => DefinedOrganizationInstagramFeedCreateWithoutItemsInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramFeedCreateWithoutItemsInput)
    create!: DefinedOrganizationInstagramFeedCreateWithoutItemsInput;
}
