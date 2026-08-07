import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramFeedCreateWithoutItemsInput } from './defined-organization-instagram-feed-create-without-items.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramFeedCreateOrConnectWithoutItemsInput } from './defined-organization-instagram-feed-create-or-connect-without-items.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationInstagramFeedWhereUniqueInput } from './defined-organization-instagram-feed-where-unique.input';

@InputType()
export class DefinedOrganizationInstagramFeedCreateNestedOneWithoutItemsInput {

    @Field(() => DefinedOrganizationInstagramFeedCreateWithoutItemsInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedCreateWithoutItemsInput)
    create?: DefinedOrganizationInstagramFeedCreateWithoutItemsInput;

    @Field(() => DefinedOrganizationInstagramFeedCreateOrConnectWithoutItemsInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedCreateOrConnectWithoutItemsInput)
    connectOrCreate?: DefinedOrganizationInstagramFeedCreateOrConnectWithoutItemsInput;

    @Field(() => DefinedOrganizationInstagramFeedWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationInstagramFeedWhereUniqueInput, 'id' | 'organizationId'>;
}
