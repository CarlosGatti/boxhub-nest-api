import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SocialMediaType } from '../prisma/social-media-type.enum';
import { DefinedInstagramIntegrationCreateNestedOneWithoutMediaInput } from '../defined-instagram-integration/defined-instagram-integration-create-nested-one-without-media.input';

@InputType()
export class DefinedInstagramMediaCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    instagramMediaId!: string;

    @Field(() => SocialMediaType, {nullable:false})
    mediaType!: keyof typeof SocialMediaType;

    @Field(() => String, {nullable:true})
    mediaUrl?: string;

    @Field(() => String, {nullable:true})
    thumbnailUrl?: string;

    @Field(() => String, {nullable:true})
    permalink?: string;

    @Field(() => String, {nullable:true})
    caption?: string;

    @Field(() => Date, {nullable:true})
    instagramCreatedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => DefinedInstagramIntegrationCreateNestedOneWithoutMediaInput, {nullable:false})
    integration!: DefinedInstagramIntegrationCreateNestedOneWithoutMediaInput;
}
