import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryMediaWhereInput } from './defined-organization-gallery-media-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryMediaOrderByWithRelationInput } from './defined-organization-gallery-media-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryMediaWhereUniqueInput } from './defined-organization-gallery-media-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationGalleryMediaCountAggregateInput } from './defined-organization-gallery-media-count-aggregate.input';
import { DefinedOrganizationGalleryMediaAvgAggregateInput } from './defined-organization-gallery-media-avg-aggregate.input';
import { DefinedOrganizationGalleryMediaSumAggregateInput } from './defined-organization-gallery-media-sum-aggregate.input';
import { DefinedOrganizationGalleryMediaMinAggregateInput } from './defined-organization-gallery-media-min-aggregate.input';
import { DefinedOrganizationGalleryMediaMaxAggregateInput } from './defined-organization-gallery-media-max-aggregate.input';

@ArgsType()
export class DefinedOrganizationGalleryMediaAggregateArgs {

    @Field(() => DefinedOrganizationGalleryMediaWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaWhereInput)
    where?: DefinedOrganizationGalleryMediaWhereInput;

    @Field(() => [DefinedOrganizationGalleryMediaOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationGalleryMediaOrderByWithRelationInput>;

    @Field(() => DefinedOrganizationGalleryMediaWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DefinedOrganizationGalleryMediaWhereUniqueInput, 'id' | 'galleryPostId_position'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => DefinedOrganizationGalleryMediaCountAggregateInput, {nullable:true})
    _count?: DefinedOrganizationGalleryMediaCountAggregateInput;

    @Field(() => DefinedOrganizationGalleryMediaAvgAggregateInput, {nullable:true})
    _avg?: DefinedOrganizationGalleryMediaAvgAggregateInput;

    @Field(() => DefinedOrganizationGalleryMediaSumAggregateInput, {nullable:true})
    _sum?: DefinedOrganizationGalleryMediaSumAggregateInput;

    @Field(() => DefinedOrganizationGalleryMediaMinAggregateInput, {nullable:true})
    _min?: DefinedOrganizationGalleryMediaMinAggregateInput;

    @Field(() => DefinedOrganizationGalleryMediaMaxAggregateInput, {nullable:true})
    _max?: DefinedOrganizationGalleryMediaMaxAggregateInput;
}
