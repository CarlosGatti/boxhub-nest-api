import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SocialMediaType } from './social-media-type.enum';

@InputType()
export class NestedEnumSocialMediaTypeFilter {

    @Field(() => SocialMediaType, {nullable:true})
    equals?: keyof typeof SocialMediaType;

    @Field(() => [SocialMediaType], {nullable:true})
    in?: Array<keyof typeof SocialMediaType>;

    @Field(() => [SocialMediaType], {nullable:true})
    notIn?: Array<keyof typeof SocialMediaType>;

    @Field(() => NestedEnumSocialMediaTypeFilter, {nullable:true})
    not?: NestedEnumSocialMediaTypeFilter;
}
