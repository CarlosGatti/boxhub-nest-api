import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryTagWhereInput } from './defined-organization-gallery-tag-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryTagOrderByWithRelationInput } from './defined-organization-gallery-tag-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryTagWhereUniqueInput } from './defined-organization-gallery-tag-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationGalleryTagCountAggregateInput } from './defined-organization-gallery-tag-count-aggregate.input';
import { DefinedOrganizationGalleryTagAvgAggregateInput } from './defined-organization-gallery-tag-avg-aggregate.input';
import { DefinedOrganizationGalleryTagSumAggregateInput } from './defined-organization-gallery-tag-sum-aggregate.input';
import { DefinedOrganizationGalleryTagMinAggregateInput } from './defined-organization-gallery-tag-min-aggregate.input';
import { DefinedOrganizationGalleryTagMaxAggregateInput } from './defined-organization-gallery-tag-max-aggregate.input';

@ArgsType()
export class DefinedOrganizationGalleryTagAggregateArgs {

    @Field(() => DefinedOrganizationGalleryTagWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryTagWhereInput)
    where?: DefinedOrganizationGalleryTagWhereInput;

    @Field(() => [DefinedOrganizationGalleryTagOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationGalleryTagOrderByWithRelationInput>;

    @Field(() => DefinedOrganizationGalleryTagWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DefinedOrganizationGalleryTagWhereUniqueInput, 'id' | 'organizationId_slug'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => DefinedOrganizationGalleryTagCountAggregateInput, {nullable:true})
    _count?: DefinedOrganizationGalleryTagCountAggregateInput;

    @Field(() => DefinedOrganizationGalleryTagAvgAggregateInput, {nullable:true})
    _avg?: DefinedOrganizationGalleryTagAvgAggregateInput;

    @Field(() => DefinedOrganizationGalleryTagSumAggregateInput, {nullable:true})
    _sum?: DefinedOrganizationGalleryTagSumAggregateInput;

    @Field(() => DefinedOrganizationGalleryTagMinAggregateInput, {nullable:true})
    _min?: DefinedOrganizationGalleryTagMinAggregateInput;

    @Field(() => DefinedOrganizationGalleryTagMaxAggregateInput, {nullable:true})
    _max?: DefinedOrganizationGalleryTagMaxAggregateInput;
}
