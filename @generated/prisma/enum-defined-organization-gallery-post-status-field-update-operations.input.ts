import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostStatus } from './defined-organization-gallery-post-status.enum';

@InputType()
export class EnumDefinedOrganizationGalleryPostStatusFieldUpdateOperationsInput {

    @Field(() => DefinedOrganizationGalleryPostStatus, {nullable:true})
    set?: keyof typeof DefinedOrganizationGalleryPostStatus;
}
