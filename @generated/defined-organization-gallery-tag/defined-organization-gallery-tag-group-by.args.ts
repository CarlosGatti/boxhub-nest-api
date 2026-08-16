import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryTagWhereInput } from './defined-organization-gallery-tag-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryTagOrderByWithAggregationInput } from './defined-organization-gallery-tag-order-by-with-aggregation.input';
import { DefinedOrganizationGalleryTagScalarFieldEnum } from './defined-organization-gallery-tag-scalar-field.enum';
import { DefinedOrganizationGalleryTagScalarWhereWithAggregatesInput } from './defined-organization-gallery-tag-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationGalleryTagCountAggregateInput } from './defined-organization-gallery-tag-count-aggregate.input';
import { DefinedOrganizationGalleryTagAvgAggregateInput } from './defined-organization-gallery-tag-avg-aggregate.input';
import { DefinedOrganizationGalleryTagSumAggregateInput } from './defined-organization-gallery-tag-sum-aggregate.input';
import { DefinedOrganizationGalleryTagMinAggregateInput } from './defined-organization-gallery-tag-min-aggregate.input';
import { DefinedOrganizationGalleryTagMaxAggregateInput } from './defined-organization-gallery-tag-max-aggregate.input';

@ArgsType()
export class DefinedOrganizationGalleryTagGroupByArgs {

    @Field(() => DefinedOrganizationGalleryTagWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryTagWhereInput)
    where?: DefinedOrganizationGalleryTagWhereInput;

    @Field(() => [DefinedOrganizationGalleryTagOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationGalleryTagOrderByWithAggregationInput>;

    @Field(() => [DefinedOrganizationGalleryTagScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof DefinedOrganizationGalleryTagScalarFieldEnum>;

    @Field(() => DefinedOrganizationGalleryTagScalarWhereWithAggregatesInput, {nullable:true})
    having?: DefinedOrganizationGalleryTagScalarWhereWithAggregatesInput;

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
