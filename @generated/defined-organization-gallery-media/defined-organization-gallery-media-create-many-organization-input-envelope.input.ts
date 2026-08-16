import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryMediaCreateManyOrganizationInput } from './defined-organization-gallery-media-create-many-organization.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedOrganizationGalleryMediaCreateManyOrganizationInputEnvelope {

    @Field(() => [DefinedOrganizationGalleryMediaCreateManyOrganizationInput], {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaCreateManyOrganizationInput)
    data!: Array<DefinedOrganizationGalleryMediaCreateManyOrganizationInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
