import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SocialMediaType } from './social-media-type.enum';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumSocialMediaTypeFilter } from './nested-enum-social-media-type-filter.input';

@InputType()
export class NestedEnumSocialMediaTypeWithAggregatesFilter {

    @Field(() => SocialMediaType, {nullable:true})
    equals?: keyof typeof SocialMediaType;

    @Field(() => [SocialMediaType], {nullable:true})
    in?: Array<keyof typeof SocialMediaType>;

    @Field(() => [SocialMediaType], {nullable:true})
    notIn?: Array<keyof typeof SocialMediaType>;

    @Field(() => NestedEnumSocialMediaTypeWithAggregatesFilter, {nullable:true})
    not?: NestedEnumSocialMediaTypeWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumSocialMediaTypeFilter, {nullable:true})
    _min?: NestedEnumSocialMediaTypeFilter;

    @Field(() => NestedEnumSocialMediaTypeFilter, {nullable:true})
    _max?: NestedEnumSocialMediaTypeFilter;
}
