import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationInstagramFeedWhereUniqueInput } from './defined-organization-instagram-feed-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramFeedCreateInput } from './defined-organization-instagram-feed-create.input';
import { DefinedOrganizationInstagramFeedUpdateInput } from './defined-organization-instagram-feed-update.input';

@ArgsType()
export class UpsertOneDefinedOrganizationInstagramFeedArgs {

    @Field(() => DefinedOrganizationInstagramFeedWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramFeedWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationInstagramFeedWhereUniqueInput, 'id' | 'organizationId'>;

    @Field(() => DefinedOrganizationInstagramFeedCreateInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramFeedCreateInput)
    create!: DefinedOrganizationInstagramFeedCreateInput;

    @Field(() => DefinedOrganizationInstagramFeedUpdateInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramFeedUpdateInput)
    update!: DefinedOrganizationInstagramFeedUpdateInput;
}
