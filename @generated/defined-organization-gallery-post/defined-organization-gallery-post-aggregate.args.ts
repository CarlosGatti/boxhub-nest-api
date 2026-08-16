import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostWhereInput } from './defined-organization-gallery-post-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostOrderByWithRelationInput } from './defined-organization-gallery-post-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostWhereUniqueInput } from './defined-organization-gallery-post-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostCountAggregateInput } from './defined-organization-gallery-post-count-aggregate.input';
import { DefinedOrganizationGalleryPostAvgAggregateInput } from './defined-organization-gallery-post-avg-aggregate.input';
import { DefinedOrganizationGalleryPostSumAggregateInput } from './defined-organization-gallery-post-sum-aggregate.input';
import { DefinedOrganizationGalleryPostMinAggregateInput } from './defined-organization-gallery-post-min-aggregate.input';
import { DefinedOrganizationGalleryPostMaxAggregateInput } from './defined-organization-gallery-post-max-aggregate.input';

@ArgsType()
export class DefinedOrganizationGalleryPostAggregateArgs {

    @Field(() => DefinedOrganizationGalleryPostWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostWhereInput)
    where?: DefinedOrganizationGalleryPostWhereInput;

    @Field(() => [DefinedOrganizationGalleryPostOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationGalleryPostOrderByWithRelationInput>;

    @Field(() => DefinedOrganizationGalleryPostWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DefinedOrganizationGalleryPostWhereUniqueInput, 'id' | 'coverMediaId'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => DefinedOrganizationGalleryPostCountAggregateInput, {nullable:true})
    _count?: DefinedOrganizationGalleryPostCountAggregateInput;

    @Field(() => DefinedOrganizationGalleryPostAvgAggregateInput, {nullable:true})
    _avg?: DefinedOrganizationGalleryPostAvgAggregateInput;

    @Field(() => DefinedOrganizationGalleryPostSumAggregateInput, {nullable:true})
    _sum?: DefinedOrganizationGalleryPostSumAggregateInput;

    @Field(() => DefinedOrganizationGalleryPostMinAggregateInput, {nullable:true})
    _min?: DefinedOrganizationGalleryPostMinAggregateInput;

    @Field(() => DefinedOrganizationGalleryPostMaxAggregateInput, {nullable:true})
    _max?: DefinedOrganizationGalleryPostMaxAggregateInput;
}
