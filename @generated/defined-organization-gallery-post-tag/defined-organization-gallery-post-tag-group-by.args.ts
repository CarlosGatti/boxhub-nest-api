import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostTagWhereInput } from './defined-organization-gallery-post-tag-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostTagOrderByWithAggregationInput } from './defined-organization-gallery-post-tag-order-by-with-aggregation.input';
import { DefinedOrganizationGalleryPostTagScalarFieldEnum } from './defined-organization-gallery-post-tag-scalar-field.enum';
import { DefinedOrganizationGalleryPostTagScalarWhereWithAggregatesInput } from './defined-organization-gallery-post-tag-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostTagCountAggregateInput } from './defined-organization-gallery-post-tag-count-aggregate.input';
import { DefinedOrganizationGalleryPostTagMinAggregateInput } from './defined-organization-gallery-post-tag-min-aggregate.input';
import { DefinedOrganizationGalleryPostTagMaxAggregateInput } from './defined-organization-gallery-post-tag-max-aggregate.input';

@ArgsType()
export class DefinedOrganizationGalleryPostTagGroupByArgs {

    @Field(() => DefinedOrganizationGalleryPostTagWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagWhereInput)
    where?: DefinedOrganizationGalleryPostTagWhereInput;

    @Field(() => [DefinedOrganizationGalleryPostTagOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationGalleryPostTagOrderByWithAggregationInput>;

    @Field(() => [DefinedOrganizationGalleryPostTagScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof DefinedOrganizationGalleryPostTagScalarFieldEnum>;

    @Field(() => DefinedOrganizationGalleryPostTagScalarWhereWithAggregatesInput, {nullable:true})
    having?: DefinedOrganizationGalleryPostTagScalarWhereWithAggregatesInput;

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
