import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';

@InputType()
export class DefinedOrganizationGalleryTagScalarWhereWithAggregatesInput {

    @Field(() => [DefinedOrganizationGalleryTagScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<DefinedOrganizationGalleryTagScalarWhereWithAggregatesInput>;

    @Field(() => [DefinedOrganizationGalleryTagScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<DefinedOrganizationGalleryTagScalarWhereWithAggregatesInput>;

    @Field(() => [DefinedOrganizationGalleryTagScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<DefinedOrganizationGalleryTagScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    organizationId?: IntWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    slug?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    label?: StringWithAggregatesFilter;
}
