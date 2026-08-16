import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostTagWhereInput } from './defined-organization-gallery-post-tag-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostTagOrderByWithRelationInput } from './defined-organization-gallery-post-tag-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostTagWhereUniqueInput } from './defined-organization-gallery-post-tag-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostTagCountAggregateInput } from './defined-organization-gallery-post-tag-count-aggregate.input';
import { DefinedOrganizationGalleryPostTagMinAggregateInput } from './defined-organization-gallery-post-tag-min-aggregate.input';
import { DefinedOrganizationGalleryPostTagMaxAggregateInput } from './defined-organization-gallery-post-tag-max-aggregate.input';

@ArgsType()
export class DefinedOrganizationGalleryPostTagAggregateArgs {

    @Field(() => DefinedOrganizationGalleryPostTagWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagWhereInput)
    where?: DefinedOrganizationGalleryPostTagWhereInput;

    @Field(() => [DefinedOrganizationGalleryPostTagOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationGalleryPostTagOrderByWithRelationInput>;

    @Field(() => DefinedOrganizationGalleryPostTagWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DefinedOrganizationGalleryPostTagWhereUniqueInput, 'galleryPostId_galleryTagId'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => DefinedOrganizationGalleryPostTagCountAggregateInput, {nullable:true})
    _count?: DefinedOrganizationGalleryPostTagCountAggregateInput;

    @Field(() => DefinedOrganizationGalleryPostTagMinAggregateInput, {nullable:true})
    _min?: DefinedOrganizationGalleryPostTagMinAggregateInput;

    @Field(() => DefinedOrganizationGalleryPostTagMaxAggregateInput, {nullable:true})
    _max?: DefinedOrganizationGalleryPostTagMaxAggregateInput;
}
