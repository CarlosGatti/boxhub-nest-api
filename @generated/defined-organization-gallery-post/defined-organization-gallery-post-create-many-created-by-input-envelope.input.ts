import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostCreateManyCreatedByInput } from './defined-organization-gallery-post-create-many-created-by.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedOrganizationGalleryPostCreateManyCreatedByInputEnvelope {

    @Field(() => [DefinedOrganizationGalleryPostCreateManyCreatedByInput], {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostCreateManyCreatedByInput)
    data!: Array<DefinedOrganizationGalleryPostCreateManyCreatedByInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
