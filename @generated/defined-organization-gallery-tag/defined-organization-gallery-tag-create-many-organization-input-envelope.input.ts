import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryTagCreateManyOrganizationInput } from './defined-organization-gallery-tag-create-many-organization.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedOrganizationGalleryTagCreateManyOrganizationInputEnvelope {

    @Field(() => [DefinedOrganizationGalleryTagCreateManyOrganizationInput], {nullable:false})
    @Type(() => DefinedOrganizationGalleryTagCreateManyOrganizationInput)
    data!: Array<DefinedOrganizationGalleryTagCreateManyOrganizationInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
