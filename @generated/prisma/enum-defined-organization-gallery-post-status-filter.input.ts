import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostStatus } from './defined-organization-gallery-post-status.enum';
import { NestedEnumDefinedOrganizationGalleryPostStatusFilter } from './nested-enum-defined-organization-gallery-post-status-filter.input';

@InputType()
export class EnumDefinedOrganizationGalleryPostStatusFilter {

    @Field(() => DefinedOrganizationGalleryPostStatus, {nullable:true})
    equals?: keyof typeof DefinedOrganizationGalleryPostStatus;

    @Field(() => [DefinedOrganizationGalleryPostStatus], {nullable:true})
    in?: Array<keyof typeof DefinedOrganizationGalleryPostStatus>;

    @Field(() => [DefinedOrganizationGalleryPostStatus], {nullable:true})
    notIn?: Array<keyof typeof DefinedOrganizationGalleryPostStatus>;

    @Field(() => NestedEnumDefinedOrganizationGalleryPostStatusFilter, {nullable:true})
    not?: NestedEnumDefinedOrganizationGalleryPostStatusFilter;
}
