import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramFeedCreateWithoutItemsInput } from './defined-organization-instagram-feed-create-without-items.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramFeedCreateOrConnectWithoutItemsInput } from './defined-organization-instagram-feed-create-or-connect-without-items.input';
import { DefinedOrganizationInstagramFeedUpsertWithoutItemsInput } from './defined-organization-instagram-feed-upsert-without-items.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationInstagramFeedWhereUniqueInput } from './defined-organization-instagram-feed-where-unique.input';
import { DefinedOrganizationInstagramFeedUpdateToOneWithWhereWithoutItemsInput } from './defined-organization-instagram-feed-update-to-one-with-where-without-items.input';

@InputType()
export class DefinedOrganizationInstagramFeedUpdateOneRequiredWithoutItemsNestedInput {

    @Field(() => DefinedOrganizationInstagramFeedCreateWithoutItemsInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedCreateWithoutItemsInput)
    create?: DefinedOrganizationInstagramFeedCreateWithoutItemsInput;

    @Field(() => DefinedOrganizationInstagramFeedCreateOrConnectWithoutItemsInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedCreateOrConnectWithoutItemsInput)
    connectOrCreate?: DefinedOrganizationInstagramFeedCreateOrConnectWithoutItemsInput;

    @Field(() => DefinedOrganizationInstagramFeedUpsertWithoutItemsInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedUpsertWithoutItemsInput)
    upsert?: DefinedOrganizationInstagramFeedUpsertWithoutItemsInput;

    @Field(() => DefinedOrganizationInstagramFeedWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationInstagramFeedWhereUniqueInput, 'id' | 'organizationId'>;

    @Field(() => DefinedOrganizationInstagramFeedUpdateToOneWithWhereWithoutItemsInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedUpdateToOneWithWhereWithoutItemsInput)
    update?: DefinedOrganizationInstagramFeedUpdateToOneWithWhereWithoutItemsInput;
}
