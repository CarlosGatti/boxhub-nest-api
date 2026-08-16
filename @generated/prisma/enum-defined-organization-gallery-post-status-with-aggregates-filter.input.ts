import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostStatus } from './defined-organization-gallery-post-status.enum';
import { NestedEnumDefinedOrganizationGalleryPostStatusWithAggregatesFilter } from './nested-enum-defined-organization-gallery-post-status-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumDefinedOrganizationGalleryPostStatusFilter } from './nested-enum-defined-organization-gallery-post-status-filter.input';

@InputType()
export class EnumDefinedOrganizationGalleryPostStatusWithAggregatesFilter {

    @Field(() => DefinedOrganizationGalleryPostStatus, {nullable:true})
    equals?: keyof typeof DefinedOrganizationGalleryPostStatus;

    @Field(() => [DefinedOrganizationGalleryPostStatus], {nullable:true})
    in?: Array<keyof typeof DefinedOrganizationGalleryPostStatus>;

    @Field(() => [DefinedOrganizationGalleryPostStatus], {nullable:true})
    notIn?: Array<keyof typeof DefinedOrganizationGalleryPostStatus>;

    @Field(() => NestedEnumDefinedOrganizationGalleryPostStatusWithAggregatesFilter, {nullable:true})
    not?: NestedEnumDefinedOrganizationGalleryPostStatusWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumDefinedOrganizationGalleryPostStatusFilter, {nullable:true})
    _min?: NestedEnumDefinedOrganizationGalleryPostStatusFilter;

    @Field(() => NestedEnumDefinedOrganizationGalleryPostStatusFilter, {nullable:true})
    _max?: NestedEnumDefinedOrganizationGalleryPostStatusFilter;
}
