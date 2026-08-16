import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';

@InputType()
export class DefinedOrganizationGalleryTagScalarWhereInput {

    @Field(() => [DefinedOrganizationGalleryTagScalarWhereInput], {nullable:true})
    AND?: Array<DefinedOrganizationGalleryTagScalarWhereInput>;

    @Field(() => [DefinedOrganizationGalleryTagScalarWhereInput], {nullable:true})
    OR?: Array<DefinedOrganizationGalleryTagScalarWhereInput>;

    @Field(() => [DefinedOrganizationGalleryTagScalarWhereInput], {nullable:true})
    NOT?: Array<DefinedOrganizationGalleryTagScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => IntFilter, {nullable:true})
    organizationId?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    slug?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    label?: StringFilter;
}
