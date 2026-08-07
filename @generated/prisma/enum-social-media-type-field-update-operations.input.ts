import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SocialMediaType } from './social-media-type.enum';

@InputType()
export class EnumSocialMediaTypeFieldUpdateOperationsInput {

    @Field(() => SocialMediaType, {nullable:true})
    set?: keyof typeof SocialMediaType;
}
