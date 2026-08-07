import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramFeedUpdateInput } from './defined-organization-instagram-feed-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationInstagramFeedWhereUniqueInput } from './defined-organization-instagram-feed-where-unique.input';

@ArgsType()
export class UpdateOneDefinedOrganizationInstagramFeedArgs {

    @Field(() => DefinedOrganizationInstagramFeedUpdateInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramFeedUpdateInput)
    data!: DefinedOrganizationInstagramFeedUpdateInput;

    @Field(() => DefinedOrganizationInstagramFeedWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramFeedWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationInstagramFeedWhereUniqueInput, 'id' | 'organizationId'>;
}
