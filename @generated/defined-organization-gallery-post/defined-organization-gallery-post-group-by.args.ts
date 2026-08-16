import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostWhereInput } from './defined-organization-gallery-post-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostOrderByWithAggregationInput } from './defined-organization-gallery-post-order-by-with-aggregation.input';
import { DefinedOrganizationGalleryPostScalarFieldEnum } from './defined-organization-gallery-post-scalar-field.enum';
import { DefinedOrganizationGalleryPostScalarWhereWithAggregatesInput } from './defined-organization-gallery-post-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostCountAggregateInput } from './defined-organization-gallery-post-count-aggregate.input';
import { DefinedOrganizationGalleryPostAvgAggregateInput } from './defined-organization-gallery-post-avg-aggregate.input';
import { DefinedOrganizationGalleryPostSumAggregateInput } from './defined-organization-gallery-post-sum-aggregate.input';
import { DefinedOrganizationGalleryPostMinAggregateInput } from './defined-organization-gallery-post-min-aggregate.input';
import { DefinedOrganizationGalleryPostMaxAggregateInput } from './defined-organization-gallery-post-max-aggregate.input';

@ArgsType()
export class DefinedOrganizationGalleryPostGroupByArgs {

    @Field(() => DefinedOrganizationGalleryPostWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostWhereInput)
    where?: DefinedOrganizationGalleryPostWhereInput;

    @Field(() => [DefinedOrganizationGalleryPostOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationGalleryPostOrderByWithAggregationInput>;

    @Field(() => [DefinedOrganizationGalleryPostScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof DefinedOrganizationGalleryPostScalarFieldEnum>;

    @Field(() => DefinedOrganizationGalleryPostScalarWhereWithAggregatesInput, {nullable:true})
    having?: DefinedOrganizationGalleryPostScalarWhereWithAggregatesInput;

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
