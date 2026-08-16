import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';

@InputType()
export class DefinedOrganizationGalleryPostTagScalarWhereWithAggregatesInput {

    @Field(() => [DefinedOrganizationGalleryPostTagScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<DefinedOrganizationGalleryPostTagScalarWhereWithAggregatesInput>;

    @Field(() => [DefinedOrganizationGalleryPostTagScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<DefinedOrganizationGalleryPostTagScalarWhereWithAggregatesInput>;

    @Field(() => [DefinedOrganizationGalleryPostTagScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<DefinedOrganizationGalleryPostTagScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    galleryPostId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    galleryTagId?: StringWithAggregatesFilter;
}
