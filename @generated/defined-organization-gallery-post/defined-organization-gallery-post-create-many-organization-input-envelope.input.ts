import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostCreateManyOrganizationInput } from './defined-organization-gallery-post-create-many-organization.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedOrganizationGalleryPostCreateManyOrganizationInputEnvelope {

    @Field(() => [DefinedOrganizationGalleryPostCreateManyOrganizationInput], {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostCreateManyOrganizationInput)
    data!: Array<DefinedOrganizationGalleryPostCreateManyOrganizationInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
